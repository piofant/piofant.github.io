/*************** 
 * Strakh *
 ***************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2026.2.5.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'strakh';  // from the Builder filename that created this script
let expInfo = {
    'participant': '',
    'session': '001',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// Run 'Before Experiment' code from settings_code
// === ДЛИТЕЛЬНОСТИ В СЕКУНДАХ — браузерная версия ===
var baseline_dur = 300;
var hold_dur = 45;
var recovery_dur = 75;
// ?fast=1 в адресе — быстрый прогон по 5 секунд для проверки
if (new URLSearchParams(window.location.search).get('fast')) { baseline_dur = 5; hold_dur = 5; recovery_dur = 5; }

function clockNow() { const d = new Date(); return d.toTimeString().slice(0, 8) + '.' + String(d.getMilliseconds()).padStart(3, '0'); }

// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([0,0,0]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(welcomeRoutineBegin());
flowScheduler.add(welcomeRoutineEachFrame());
flowScheduler.add(welcomeRoutineEnd());
const rate_beforeLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(rate_beforeLoopBegin(rate_beforeLoopScheduler));
flowScheduler.add(rate_beforeLoopScheduler);
flowScheduler.add(rate_beforeLoopEnd);


flowScheduler.add(baselineRoutineBegin());
flowScheduler.add(baselineRoutineEachFrame());
flowScheduler.add(baselineRoutineEnd());
flowScheduler.add(stimulusRoutineBegin());
flowScheduler.add(stimulusRoutineEachFrame());
flowScheduler.add(stimulusRoutineEnd());
flowScheduler.add(holdRoutineBegin());
flowScheduler.add(holdRoutineEachFrame());
flowScheduler.add(holdRoutineEnd());
const rate_afterLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(rate_afterLoopBegin(rate_afterLoopScheduler));
flowScheduler.add(rate_afterLoopScheduler);
flowScheduler.add(rate_afterLoopEnd);


flowScheduler.add(recoveryRoutineBegin());
flowScheduler.add(recoveryRoutineEachFrame());
flowScheduler.add(recoveryRoutineEnd());
flowScheduler.add(goodbyeRoutineBegin());
flowScheduler.add(goodbyeRoutineEachFrame());
flowScheduler.add(goodbyeRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'questions_before.csv', 'path': 'questions_before.csv'},
    {'name': 'questions_after.csv', 'path': 'questions_after.csv'},
    {'name': 'stimulus.wav', 'path': 'stimulus.wav'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2026.2.5';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + ((((("data/" + expInfo["participant"]) + "_") + expName) + "_") + expInfo["date"]));
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var welcomeClock;
var welcome_text;
var welcome_key;
var ratingClock;
var question_text;
var rate_slider;
var anchor_low;
var anchor_high;
var hint_text;
var confirm_key;
var baselineClock;
var fix_base;
var stimulusClock;
var fix_stim;
var stim_sound;
var holdClock;
var hold_text;
var recoveryClock;
var fix_rec;
var goodbyeClock;
var end_text;
var end_key;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "welcome"
  welcomeClock = new util.Clock();
  welcome_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'welcome_text',
    text: 'Здравствуйте!\n\nСначала несколько минут вы спокойно посидите, глядя на крестик.\nПотом прозвучит запись. После неё ответите на несколько вопросов.\n\nОстановить эксперимент можно в любой момент — просто скажите об этом.\n\nКогда будете готовы, нажмите пробел.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.04,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  welcome_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "rating"
  ratingClock = new util.Clock();
  question_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'question_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.2], draggable: false, height: 0.045,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  rate_slider = new visual.Slider({
    win: psychoJS.window, name: 'rate_slider',
    startValue: undefined,
    size: [1.0, 0.05], pos: [0, (- 0.05)], ori: 0.0, units: psychoJS.window.units,
    labels: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], fontSize: 0.035, ticks: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    granularity: 1.0, style: ["RATING"],
    color: new util.Color('LightGray'), markerColor: new util.Color('Red'), lineColor: new util.Color('White'), 
    opacity: undefined, fontFamily: 'Noto Sans', bold: true, italic: false, depth: -1, 
    flip: false,
  });
  
  anchor_low = new visual.TextStim({
    win: psychoJS.window,
    name: 'anchor_low',
    text: 'совсем нет',
    font: 'Arial',
    units: undefined, 
    pos: [(- 0.5), (- 0.17)], draggable: false, height: 0.03,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  anchor_high = new visual.TextStim({
    win: psychoJS.window,
    name: 'anchor_high',
    text: 'максимально',
    font: 'Arial',
    units: undefined, 
    pos: [0.5, (- 0.17)], draggable: false, height: 0.03,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -3.0 
  });
  
  hint_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'hint_text',
    text: 'Отметьте ответ мышкой, затем нажмите пробел',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.3)], draggable: false, height: 0.03,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('#DDDDDD'),  opacity: undefined,
    depth: -4.0 
  });
  
  confirm_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "baseline"
  baselineClock = new util.Clock();
  fix_base = new visual.TextStim({
    win: psychoJS.window,
    name: 'fix_base',
    text: '+',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.08,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "stimulus"
  stimulusClock = new util.Clock();
  fix_stim = new visual.TextStim({
    win: psychoJS.window,
    name: 'fix_stim',
    text: '+',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.08,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  stim_sound = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: (- 1),
      });
  stim_sound.setVolume(1.0);
  stim_sound.isPlaying = false;
  stim_sound.isFinished = false;
  // Initialize components for Routine "hold"
  holdClock = new util.Clock();
  hold_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'hold_text',
    text: 'Продолжайте представлять эту ситуацию.\n\nМожно закрыть глаза.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.04,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "recovery"
  recoveryClock = new util.Clock();
  fix_rec = new visual.TextStim({
    win: psychoJS.window,
    name: 'fix_rec',
    text: '+',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.08,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "goodbye"
  goodbyeClock = new util.Clock();
  end_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'end_text',
    text: 'Спасибо! Эксперимент окончен.\n\nСейчас снимем датчики.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.04,  wrapWidth: 1.2, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  end_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var welcomeMaxDurationReached;
var _welcome_key_allKeys;
var welcomeMaxDuration;
var welcomeComponents;
function welcomeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'welcome' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    welcomeClock.reset();
    routineTimer.reset();
    welcomeMaxDurationReached = false;
    // update component parameters for each repeat
    welcome_key.keys = undefined;
    welcome_key.rt = undefined;
    _welcome_key_allKeys = [];
    psychoJS.experiment.addData('welcome.started', globalClock.getTime());
    welcomeMaxDuration = null
    // keep track of which components have finished
    welcomeComponents = [];
    welcomeComponents.push(welcome_text);
    welcomeComponents.push(welcome_key);
    
    for (const thisComponent of welcomeComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function welcomeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'welcome' ---
    // get current time
    t = welcomeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *welcome_text* updates
    if (t >= 0.0 && welcome_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      welcome_text.tStart = t;  // (not accounting for frame time here)
      welcome_text.frameNStart = frameN;  // exact frame index
      
      welcome_text.setAutoDraw(true);
    }
    
    
    // if welcome_text is active this frame...
    if (welcome_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *welcome_key* updates
    if (t >= 0.0 && welcome_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      welcome_key.tStart = t;  // (not accounting for frame time here)
      welcome_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { welcome_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { welcome_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { welcome_key.clearEvents(); });
    }
    
    // if welcome_key is active this frame...
    if (welcome_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = welcome_key.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _welcome_key_allKeys = _welcome_key_allKeys.concat(theseKeys);
      if (_welcome_key_allKeys.length > 0) {
        welcome_key.keys = _welcome_key_allKeys[_welcome_key_allKeys.length - 1].name;  // just the last key pressed
        welcome_key.rt = _welcome_key_allKeys[_welcome_key_allKeys.length - 1].rt;
        welcome_key.duration = _welcome_key_allKeys[_welcome_key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of welcomeComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function welcomeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'welcome' ---
    for (const thisComponent of welcomeComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('welcome.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(welcome_key.corr, level);
    }
    psychoJS.experiment.addData('welcome_key.keys', welcome_key.keys);
    if (typeof welcome_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('welcome_key.rt', welcome_key.rt);
        psychoJS.experiment.addData('welcome_key.duration', welcome_key.duration);
        routineTimer.reset();
        }
    
    welcome_key.stop();
    // the Routine "welcome" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var rate_before;
function rate_beforeLoopBegin(rate_beforeLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    rate_before = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'questions_before.csv',
      seed: undefined, name: 'rate_before'
    });
    psychoJS.experiment.addLoop(rate_before); // add the loop to the experiment
    currentLoop = rate_before;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisRate_before of rate_before) {
      snapshot = rate_before.getSnapshot();
      rate_beforeLoopScheduler.add(importConditions(snapshot));
      rate_beforeLoopScheduler.add(ratingRoutineBegin(snapshot));
      rate_beforeLoopScheduler.add(ratingRoutineEachFrame());
      rate_beforeLoopScheduler.add(ratingRoutineEnd(snapshot));
      rate_beforeLoopScheduler.add(rate_beforeLoopEndIteration(rate_beforeLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function rate_beforeLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(rate_before);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function rate_beforeLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var rate_after;
function rate_afterLoopBegin(rate_afterLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    rate_after = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'questions_after.csv',
      seed: undefined, name: 'rate_after'
    });
    psychoJS.experiment.addLoop(rate_after); // add the loop to the experiment
    currentLoop = rate_after;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisRate_after of rate_after) {
      snapshot = rate_after.getSnapshot();
      rate_afterLoopScheduler.add(importConditions(snapshot));
      rate_afterLoopScheduler.add(ratingRoutineBegin(snapshot));
      rate_afterLoopScheduler.add(ratingRoutineEachFrame());
      rate_afterLoopScheduler.add(ratingRoutineEnd(snapshot));
      rate_afterLoopScheduler.add(rate_afterLoopEndIteration(rate_afterLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function rate_afterLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(rate_after);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function rate_afterLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var ratingMaxDurationReached;
var _confirm_key_allKeys;
var ratingMaxDuration;
var ratingComponents;
function ratingRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'rating' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    ratingClock.reset();
    routineTimer.reset();
    ratingMaxDurationReached = false;
    // update component parameters for each repeat
    question_text.setText(question);
    rate_slider.reset()
    confirm_key.keys = undefined;
    confirm_key.rt = undefined;
    _confirm_key_allKeys = [];
    psychoJS.experiment.addData('rating.started', globalClock.getTime());
    ratingMaxDuration = null
    // keep track of which components have finished
    ratingComponents = [];
    ratingComponents.push(question_text);
    ratingComponents.push(rate_slider);
    ratingComponents.push(anchor_low);
    ratingComponents.push(anchor_high);
    ratingComponents.push(hint_text);
    ratingComponents.push(confirm_key);
    
    for (const thisComponent of ratingComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function ratingRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'rating' ---
    // get current time
    t = ratingClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *question_text* updates
    if (t >= 0.0 && question_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      question_text.tStart = t;  // (not accounting for frame time here)
      question_text.frameNStart = frameN;  // exact frame index
      
      question_text.setAutoDraw(true);
    }
    
    
    // if question_text is active this frame...
    if (question_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *rate_slider* updates
    if (t >= 0.0 && rate_slider.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rate_slider.tStart = t;  // (not accounting for frame time here)
      rate_slider.frameNStart = frameN;  // exact frame index
      
      rate_slider.setAutoDraw(true);
    }
    
    
    // if rate_slider is active this frame...
    if (rate_slider.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *anchor_low* updates
    if (t >= 0.0 && anchor_low.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      anchor_low.tStart = t;  // (not accounting for frame time here)
      anchor_low.frameNStart = frameN;  // exact frame index
      
      anchor_low.setAutoDraw(true);
    }
    
    
    // if anchor_low is active this frame...
    if (anchor_low.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *anchor_high* updates
    if (t >= 0.0 && anchor_high.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      anchor_high.tStart = t;  // (not accounting for frame time here)
      anchor_high.frameNStart = frameN;  // exact frame index
      
      anchor_high.setAutoDraw(true);
    }
    
    
    // if anchor_high is active this frame...
    if (anchor_high.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *hint_text* updates
    if (t >= 0.0 && hint_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      hint_text.tStart = t;  // (not accounting for frame time here)
      hint_text.frameNStart = frameN;  // exact frame index
      
      hint_text.setAutoDraw(true);
    }
    
    
    // if hint_text is active this frame...
    if (hint_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *confirm_key* updates
    if (((rate_slider.getRating() !== null)) && confirm_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      confirm_key.tStart = t;  // (not accounting for frame time here)
      confirm_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { confirm_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { confirm_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { confirm_key.clearEvents(); });
    }
    
    // if confirm_key is active this frame...
    if (confirm_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = confirm_key.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _confirm_key_allKeys = _confirm_key_allKeys.concat(theseKeys);
      if (_confirm_key_allKeys.length > 0) {
        confirm_key.keys = _confirm_key_allKeys[_confirm_key_allKeys.length - 1].name;  // just the last key pressed
        confirm_key.rt = _confirm_key_allKeys[_confirm_key_allKeys.length - 1].rt;
        confirm_key.duration = _confirm_key_allKeys[_confirm_key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of ratingComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function ratingRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'rating' ---
    for (const thisComponent of ratingComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('rating.stopped', globalClock.getTime());
    psychoJS.experiment.addData('rate_slider.response', rate_slider.getRating());
    psychoJS.experiment.addData('rate_slider.rt', rate_slider.getRT());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(confirm_key.corr, level);
    }
    psychoJS.experiment.addData('confirm_key.keys', confirm_key.keys);
    if (typeof confirm_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('confirm_key.rt', confirm_key.rt);
        psychoJS.experiment.addData('confirm_key.duration', confirm_key.duration);
        routineTimer.reset();
        }
    
    confirm_key.stop();
    // the Routine "rating" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var baselineMaxDurationReached;
var baselineMaxDuration;
var baselineComponents;
function baselineRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'baseline' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    baselineClock.reset();
    routineTimer.reset();
    baselineMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from mark_baseline
    psychoJS.experiment.addData('baseline_start_clock', clockNow());
    psychoJS.experiment.addData('baseline.started', globalClock.getTime());
    baselineMaxDuration = null
    // keep track of which components have finished
    baselineComponents = [];
    baselineComponents.push(fix_base);
    
    for (const thisComponent of baselineComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function baselineRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'baseline' ---
    // get current time
    t = baselineClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *fix_base* updates
    if (t >= 0.0 && fix_base.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      fix_base.tStart = t;  // (not accounting for frame time here)
      fix_base.frameNStart = frameN;  // exact frame index
      
      fix_base.setAutoDraw(true);
    }
    
    
    // if fix_base is active this frame...
    if (fix_base.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + baseline_dur - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (fix_base.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      fix_base.tStop = t;  // not accounting for scr refresh
      fix_base.frameNStop = frameN;  // exact frame index
      // update status
      fix_base.status = PsychoJS.Status.FINISHED;
      fix_base.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of baselineComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function baselineRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'baseline' ---
    for (const thisComponent of baselineComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('baseline.stopped', globalClock.getTime());
    // Run 'End Routine' code from mark_baseline
    psychoJS.experiment.addData('baseline_end_clock', clockNow());
    // the Routine "baseline" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var stimulusMaxDurationReached;
var stimulusMaxDuration;
var stimulusComponents;
function stimulusRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'stimulus' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    stimulusClock.reset();
    routineTimer.reset();
    stimulusMaxDurationReached = false;
    // update component parameters for each repeat
    stim_sound.isFinished = false;
    stim_sound.setValue('stimulus.wav');
    stim_sound.setVolume(1.0);
    // Run 'Begin Routine' code from mark_stimulus
    psychoJS.experiment.addData('stimulus_start_clock', clockNow());
    psychoJS.experiment.addData('stimulus.started', globalClock.getTime());
    stimulusMaxDuration = null
    // keep track of which components have finished
    stimulusComponents = [];
    stimulusComponents.push(fix_stim);
    stimulusComponents.push(stim_sound);
    
    for (const thisComponent of stimulusComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function stimulusRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'stimulus' ---
    // get current time
    t = stimulusClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *fix_stim* updates
    if (t >= 0.0 && fix_stim.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      fix_stim.tStart = t;  // (not accounting for frame time here)
      fix_stim.frameNStart = frameN;  // exact frame index
      
      fix_stim.setAutoDraw(true);
    }
    
    
    // if fix_stim is active this frame...
    if (fix_stim.status === PsychoJS.Status.STARTED) {
    }
    
    if (stim_sound.status === STARTED) {
        stim_sound.isPlaying = true;
        if (t >= (stim_sound.getDuration() + stim_sound.tStart)) {
            stim_sound.isFinished = true;
        }
    }
    // start/stop stim_sound
    if (t >= 0.0 && stim_sound.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      stim_sound.tStart = t;  // (not accounting for frame time here)
      stim_sound.frameNStart = frameN;  // exact frame index
      
      psychoJS.window.callOnFlip(function(){ stim_sound.play(); });  // screen flip
      stim_sound.status = PsychoJS.Status.STARTED;
    }
    if (stim_sound.status === PsychoJS.Status.STARTED && Boolean(false) || stim_sound.isFinished) {
      // keep track of stop time/frame for later
      stim_sound.tStop = t;  // not accounting for scr refresh
      stim_sound.frameNStop = frameN;  // exact frame index
      // update status
      stim_sound.status = PsychoJS.Status.FINISHED;
      // stop playback
      stim_sound.stop();
      // stim_sound has finished playback, so force end Routine
      continueRoutine = false;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of stimulusComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function stimulusRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'stimulus' ---
    for (const thisComponent of stimulusComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('stimulus.stopped', globalClock.getTime());
    stim_sound.stop();  // ensure sound has stopped at end of Routine
    // Run 'End Routine' code from mark_stimulus
    psychoJS.experiment.addData('stimulus_end_clock', clockNow());
    // the Routine "stimulus" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var holdMaxDurationReached;
var holdMaxDuration;
var holdComponents;
function holdRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'hold' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    holdClock.reset();
    routineTimer.reset();
    holdMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from mark_hold
    psychoJS.experiment.addData('hold_start_clock', clockNow());
    psychoJS.experiment.addData('hold.started', globalClock.getTime());
    holdMaxDuration = null
    // keep track of which components have finished
    holdComponents = [];
    holdComponents.push(hold_text);
    
    for (const thisComponent of holdComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function holdRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'hold' ---
    // get current time
    t = holdClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *hold_text* updates
    if (t >= 0.0 && hold_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      hold_text.tStart = t;  // (not accounting for frame time here)
      hold_text.frameNStart = frameN;  // exact frame index
      
      hold_text.setAutoDraw(true);
    }
    
    
    // if hold_text is active this frame...
    if (hold_text.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + hold_dur - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (hold_text.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      hold_text.tStop = t;  // not accounting for scr refresh
      hold_text.frameNStop = frameN;  // exact frame index
      // update status
      hold_text.status = PsychoJS.Status.FINISHED;
      hold_text.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of holdComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function holdRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'hold' ---
    for (const thisComponent of holdComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('hold.stopped', globalClock.getTime());
    // Run 'End Routine' code from mark_hold
    psychoJS.experiment.addData('hold_end_clock', clockNow());
    // the Routine "hold" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var recoveryMaxDurationReached;
var recoveryMaxDuration;
var recoveryComponents;
function recoveryRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'recovery' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    recoveryClock.reset();
    routineTimer.reset();
    recoveryMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from mark_recovery
    psychoJS.experiment.addData('recovery_start_clock', clockNow());
    psychoJS.experiment.addData('recovery.started', globalClock.getTime());
    recoveryMaxDuration = null
    // keep track of which components have finished
    recoveryComponents = [];
    recoveryComponents.push(fix_rec);
    
    for (const thisComponent of recoveryComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function recoveryRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'recovery' ---
    // get current time
    t = recoveryClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *fix_rec* updates
    if (t >= 0.0 && fix_rec.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      fix_rec.tStart = t;  // (not accounting for frame time here)
      fix_rec.frameNStart = frameN;  // exact frame index
      
      fix_rec.setAutoDraw(true);
    }
    
    
    // if fix_rec is active this frame...
    if (fix_rec.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + recovery_dur - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (fix_rec.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      fix_rec.tStop = t;  // not accounting for scr refresh
      fix_rec.frameNStop = frameN;  // exact frame index
      // update status
      fix_rec.status = PsychoJS.Status.FINISHED;
      fix_rec.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of recoveryComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function recoveryRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'recovery' ---
    for (const thisComponent of recoveryComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('recovery.stopped', globalClock.getTime());
    // Run 'End Routine' code from mark_recovery
    psychoJS.experiment.addData('recovery_end_clock', clockNow());
    // the Routine "recovery" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var goodbyeMaxDurationReached;
var _end_key_allKeys;
var goodbyeMaxDuration;
var goodbyeComponents;
function goodbyeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'goodbye' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    goodbyeClock.reset();
    routineTimer.reset();
    goodbyeMaxDurationReached = false;
    // update component parameters for each repeat
    end_key.keys = undefined;
    end_key.rt = undefined;
    _end_key_allKeys = [];
    psychoJS.experiment.addData('goodbye.started', globalClock.getTime());
    goodbyeMaxDuration = null
    // keep track of which components have finished
    goodbyeComponents = [];
    goodbyeComponents.push(end_text);
    goodbyeComponents.push(end_key);
    
    for (const thisComponent of goodbyeComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function goodbyeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'goodbye' ---
    // get current time
    t = goodbyeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *end_text* updates
    if (t >= 0.0 && end_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      end_text.tStart = t;  // (not accounting for frame time here)
      end_text.frameNStart = frameN;  // exact frame index
      
      end_text.setAutoDraw(true);
    }
    
    
    // if end_text is active this frame...
    if (end_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *end_key* updates
    if (t >= 0.0 && end_key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      end_key.tStart = t;  // (not accounting for frame time here)
      end_key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { end_key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { end_key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { end_key.clearEvents(); });
    }
    
    // if end_key is active this frame...
    if (end_key.status === PsychoJS.Status.STARTED) {
      let theseKeys = end_key.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _end_key_allKeys = _end_key_allKeys.concat(theseKeys);
      if (_end_key_allKeys.length > 0) {
        end_key.keys = _end_key_allKeys[_end_key_allKeys.length - 1].name;  // just the last key pressed
        end_key.rt = _end_key_allKeys[_end_key_allKeys.length - 1].rt;
        end_key.duration = _end_key_allKeys[_end_key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of goodbyeComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function goodbyeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'goodbye' ---
    for (const thisComponent of goodbyeComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('goodbye.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(end_key.corr, level);
    }
    psychoJS.experiment.addData('end_key.keys', end_key.keys);
    if (typeof end_key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('end_key.rt', end_key.rt);
        psychoJS.experiment.addData('end_key.duration', end_key.duration);
        routineTimer.reset();
        }
    
    end_key.stop();
    // the Routine "goodbye" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
