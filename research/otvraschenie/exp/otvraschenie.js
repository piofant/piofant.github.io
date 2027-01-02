/********************* 
 * Otvraschenie *
 *********************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2026.1.3.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'otvraschenie';  // from the Builder filename that created this script
let expInfo = {
    'participant': '',
    'session': '001',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// Run 'Before Experiment' code from settings_code
// браузерная версия; ?fast=1 в адресе — все паузы по 3–5 секунд
var FAST = !!new URLSearchParams(window.location.search).get('fast');
var baseline_dur = FAST ? 5 : 300;
var hold_marked = false;
var MARKER_DUR = 2.0;  // сек, белый квадрат-маркер для фотодатчика
var MARKER_PX = 100;
var photo_marker;
var can_confirm = false;
var img_size = [0.85, 0.85];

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
flowScheduler.add(baselineRoutineBegin());
flowScheduler.add(baselineRoutineEachFrame());
flowScheduler.add(baselineRoutineEnd());
const trialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trialsLoopBegin(trialsLoopScheduler));
flowScheduler.add(trialsLoopScheduler);
flowScheduler.add(trialsLoopEnd);




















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
    {'name': 'stimuli.xlsx', 'path': 'stimuli.xlsx'},
    {'name': 'stimuli/primer.wav', 'path': 'stimuli/primer.wav'},
    {'name': 'stimuli/primer.png', 'path': 'stimuli/primer.png'},
    {'name': 'stimuli/primer.mp4', 'path': 'stimuli/primer.mp4'},
    {'name': 'questions.xlsx', 'path': 'questions.xlsx'},
    {'name': 'default.png', 'path': 'default.png'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2026.1.3';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + `data/${expInfo["participant"]}_${expName}_${expInfo["date"]}`);
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var welcomeClock;
var welcome_text;
var welcome_key;
var baselineClock;
var fix_base;
var stim_textClock;
var stim_text_show;
var stim_imageClock;
var stim_image_show;
var stim_audioClock;
var fix_audio;
var stim_sound;
var stim_videoClock;
var stim_movieClock;
var stim_movie;
var holdClock;
var hold_text;
var ratingClock;
var question_text;
var rate_slider;
var anchor_low_show;
var anchor_high_show;
var hint_text;
var confirm_key;
var recoveryClock;
var rec_text;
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
    text: 'Здравствуйте!\n\nСначала несколько минут вы спокойно посидите, глядя на крестик.\nПотом будут задания. После каждого — несколько вопросов.\n\nОстановить эксперимент можно в любой момент — просто скажите об этом.\n\nКогда будете готовы, нажмите пробел.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.04,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  welcome_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "baseline"
  baselineClock = new util.Clock();
  fix_base = new visual.TextStim({
    win: psychoJS.window,
    name: 'fix_base',
    text: '+',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.08,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "stim_text"
  stim_textClock = new util.Clock();
  stim_text_show = new visual.TextStim({
    win: psychoJS.window,
    name: 'stim_text_show',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.04,  wrapWidth: 1.5, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "stim_image"
  stim_imageClock = new util.Clock();
  stim_image_show = new visual.ImageStim({
    win : psychoJS.window,
    name : 'stim_image_show', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0], 
    draggable: false,
    size : 1.0,
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  // Initialize components for Routine "stim_audio"
  stim_audioClock = new util.Clock();
  fix_audio = new visual.TextStim({
    win: psychoJS.window,
    name: 'fix_audio',
    text: '+',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.08,  wrapWidth: 1.3, ori: 0.0,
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
  // Initialize components for Routine "stim_video"
  stim_videoClock = new util.Clock();
  stim_movieClock = new util.Clock();
  stim_movie = new visual.MovieStim({
    win: psychoJS.window,
    movie: null,
    name: 'stim_movie',
    units: psychoJS.window.units,
    pos: [0, 0],
    anchor: 'center',
    size: [1.6, 0.9],
    ori: 0.0,
    opacity: null,
    loop: false,
    noAudio: false,
    depth: 0
  })
  // Initialize components for Routine "hold"
  holdClock = new util.Clock();
  hold_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'hold_text',
    text: 'Продолжайте мысленно удерживать эту ситуацию.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.04,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "rating"
  ratingClock = new util.Clock();
  question_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'question_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.2], draggable: false, height: 0.045,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  rate_slider = new visual.Slider({
    win: psychoJS.window, name: 'rate_slider',
    startValue: undefined,
    size: [1.0, 0.05], pos: [0, (- 0.05)], ori: 0.0, units: psychoJS.window.units,
    labels: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], fontSize: 0.035, ticks: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    granularity: 1.0, style: ["RATING"],
    color: new util.Color('LightGray'), markerColor: new util.Color('Red'), lineColor: new util.Color('White'), 
    opacity: undefined, fontFamily: 'Noto Sans', bold: true, italic: false, depth: -2, 
    flip: false,
  });
  
  anchor_low_show = new visual.TextStim({
    win: psychoJS.window,
    name: 'anchor_low_show',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [(- 0.5), (- 0.17)], draggable: false, height: 0.03,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -3.0 
  });
  
  anchor_high_show = new visual.TextStim({
    win: psychoJS.window,
    name: 'anchor_high_show',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0.5, (- 0.17)], draggable: false, height: 0.03,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -4.0 
  });
  
  hint_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'hint_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.3)], draggable: false, height: 0.03,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('#DDDDDD'),  opacity: undefined,
    depth: -5.0 
  });
  
  confirm_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "recovery"
  recoveryClock = new util.Clock();
  rec_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'rec_text',
    text: ' ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.08,  wrapWidth: 1.3, ori: 0.0,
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
    pos: [0, 0], draggable: false, height: 0.04,  wrapWidth: 1.3, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  end_key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Маркер для фотодатчика: белый квадрат в левом верхнем углу на MARKER_DUR с первого кадра стимула
  photo_marker = new visual.Rect({
    win: psychoJS.window, name: 'photo_marker', units: 'pix',
    width: MARKER_PX, height: MARKER_PX, ori: 0.0,
    pos: [-psychoJS.window.size[0]/2 + MARKER_PX/2, psychoJS.window.size[1]/2 - MARKER_PX/2],
    anchor: 'center', lineWidth: 0, lineColor: new util.Color('white'),
    fillColor: new util.Color('white'), opacity: 1.0, depth: -100, interpolate: false,
  });
  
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


var trials;
function trialsLoopBegin(trialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'stimuli.xlsx',
      seed: undefined, name: 'trials'
    });
    psychoJS.experiment.addLoop(trials); // add the loop to the experiment
    currentLoop = trials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTrial of trials) {
      snapshot = trials.getSnapshot();
      trialsLoopScheduler.add(importConditions(snapshot));
      const if_textLoopScheduler = new Scheduler(psychoJS);
      trialsLoopScheduler.add(if_textLoopBegin(if_textLoopScheduler, snapshot));
      trialsLoopScheduler.add(if_textLoopScheduler);
      trialsLoopScheduler.add(if_textLoopEnd);
      const if_imageLoopScheduler = new Scheduler(psychoJS);
      trialsLoopScheduler.add(if_imageLoopBegin(if_imageLoopScheduler, snapshot));
      trialsLoopScheduler.add(if_imageLoopScheduler);
      trialsLoopScheduler.add(if_imageLoopEnd);
      const if_audioLoopScheduler = new Scheduler(psychoJS);
      trialsLoopScheduler.add(if_audioLoopBegin(if_audioLoopScheduler, snapshot));
      trialsLoopScheduler.add(if_audioLoopScheduler);
      trialsLoopScheduler.add(if_audioLoopEnd);
      const if_videoLoopScheduler = new Scheduler(psychoJS);
      trialsLoopScheduler.add(if_videoLoopBegin(if_videoLoopScheduler, snapshot));
      trialsLoopScheduler.add(if_videoLoopScheduler);
      trialsLoopScheduler.add(if_videoLoopEnd);
      const if_holdLoopScheduler = new Scheduler(psychoJS);
      trialsLoopScheduler.add(if_holdLoopBegin(if_holdLoopScheduler, snapshot));
      trialsLoopScheduler.add(if_holdLoopScheduler);
      trialsLoopScheduler.add(if_holdLoopEnd);
      const questionsLoopScheduler = new Scheduler(psychoJS);
      trialsLoopScheduler.add(questionsLoopBegin(questionsLoopScheduler, snapshot));
      trialsLoopScheduler.add(questionsLoopScheduler);
      trialsLoopScheduler.add(questionsLoopEnd);
      trialsLoopScheduler.add(recoveryRoutineBegin(snapshot));
      trialsLoopScheduler.add(recoveryRoutineEachFrame());
      trialsLoopScheduler.add(recoveryRoutineEnd(snapshot));
      trialsLoopScheduler.add(trialsLoopEndIteration(trialsLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


var if_text;
function if_textLoopBegin(if_textLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    if_text = new TrialHandler({
      psychoJS: psychoJS,
      nReps: (stim_type == 'text') * 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'if_text'
    });
    psychoJS.experiment.addLoop(if_text); // add the loop to the experiment
    currentLoop = if_text;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisIf_text of if_text) {
      snapshot = if_text.getSnapshot();
      if_textLoopScheduler.add(importConditions(snapshot));
      if_textLoopScheduler.add(stim_textRoutineBegin(snapshot));
      if_textLoopScheduler.add(stim_textRoutineEachFrame());
      if_textLoopScheduler.add(stim_textRoutineEnd(snapshot));
      if_textLoopScheduler.add(if_textLoopEndIteration(if_textLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function if_textLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(if_text);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function if_textLoopEndIteration(scheduler, snapshot) {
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
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var if_image;
function if_imageLoopBegin(if_imageLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    if_image = new TrialHandler({
      psychoJS: psychoJS,
      nReps: (stim_type == 'image') * 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'if_image'
    });
    psychoJS.experiment.addLoop(if_image); // add the loop to the experiment
    currentLoop = if_image;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisIf_image of if_image) {
      snapshot = if_image.getSnapshot();
      if_imageLoopScheduler.add(importConditions(snapshot));
      if_imageLoopScheduler.add(stim_imageRoutineBegin(snapshot));
      if_imageLoopScheduler.add(stim_imageRoutineEachFrame());
      if_imageLoopScheduler.add(stim_imageRoutineEnd(snapshot));
      if_imageLoopScheduler.add(if_imageLoopEndIteration(if_imageLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function if_imageLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(if_image);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function if_imageLoopEndIteration(scheduler, snapshot) {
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
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var if_audio;
function if_audioLoopBegin(if_audioLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    if_audio = new TrialHandler({
      psychoJS: psychoJS,
      nReps: (stim_type == 'audio') * 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'if_audio'
    });
    psychoJS.experiment.addLoop(if_audio); // add the loop to the experiment
    currentLoop = if_audio;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisIf_audio of if_audio) {
      snapshot = if_audio.getSnapshot();
      if_audioLoopScheduler.add(importConditions(snapshot));
      if_audioLoopScheduler.add(stim_audioRoutineBegin(snapshot));
      if_audioLoopScheduler.add(stim_audioRoutineEachFrame());
      if_audioLoopScheduler.add(stim_audioRoutineEnd(snapshot));
      if_audioLoopScheduler.add(if_audioLoopEndIteration(if_audioLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function if_audioLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(if_audio);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function if_audioLoopEndIteration(scheduler, snapshot) {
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
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var if_video;
function if_videoLoopBegin(if_videoLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    if_video = new TrialHandler({
      psychoJS: psychoJS,
      nReps: (stim_type == 'video') * 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'if_video'
    });
    psychoJS.experiment.addLoop(if_video); // add the loop to the experiment
    currentLoop = if_video;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisIf_video of if_video) {
      snapshot = if_video.getSnapshot();
      if_videoLoopScheduler.add(importConditions(snapshot));
      if_videoLoopScheduler.add(stim_videoRoutineBegin(snapshot));
      if_videoLoopScheduler.add(stim_videoRoutineEachFrame());
      if_videoLoopScheduler.add(stim_videoRoutineEnd(snapshot));
      if_videoLoopScheduler.add(if_videoLoopEndIteration(if_videoLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function if_videoLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(if_video);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function if_videoLoopEndIteration(scheduler, snapshot) {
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
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var if_hold;
function if_holdLoopBegin(if_holdLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    if_hold = new TrialHandler({
      psychoJS: psychoJS,
      nReps: (stim_type == 'audio') + (stim_type == 'video'), method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: undefined,
      seed: undefined, name: 'if_hold'
    });
    psychoJS.experiment.addLoop(if_hold); // add the loop to the experiment
    currentLoop = if_hold;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisIf_hold of if_hold) {
      snapshot = if_hold.getSnapshot();
      if_holdLoopScheduler.add(importConditions(snapshot));
      if_holdLoopScheduler.add(holdRoutineBegin(snapshot));
      if_holdLoopScheduler.add(holdRoutineEachFrame());
      if_holdLoopScheduler.add(holdRoutineEnd(snapshot));
      if_holdLoopScheduler.add(if_holdLoopEndIteration(if_holdLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function if_holdLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(if_hold);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function if_holdLoopEndIteration(scheduler, snapshot) {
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
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var questions;
function questionsLoopBegin(questionsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    questions = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'questions.xlsx',
      seed: undefined, name: 'questions'
    });
    psychoJS.experiment.addLoop(questions); // add the loop to the experiment
    currentLoop = questions;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisQuestion of questions) {
      snapshot = questions.getSnapshot();
      questionsLoopScheduler.add(importConditions(snapshot));
      questionsLoopScheduler.add(ratingRoutineBegin(snapshot));
      questionsLoopScheduler.add(ratingRoutineEachFrame());
      questionsLoopScheduler.add(ratingRoutineEnd(snapshot));
      questionsLoopScheduler.add(questionsLoopEndIteration(questionsLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function questionsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(questions);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function questionsLoopEndIteration(scheduler, snapshot) {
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


async function trialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trialsLoopEndIteration(scheduler, snapshot) {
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


var stim_textMaxDurationReached;
var stim_dur;
var hold_dur;
var rec_dur;
var hold_marked;
var stim_textMaxDuration;
var stim_textComponents;
function stim_textRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'stim_text' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    stim_textClock.reset();
    routineTimer.reset();
    stim_textMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from mark_text
    stim_dur = FAST ? 3 : (Number(window.stim_dur) || 0); hold_dur = FAST ? 3 : (Number(window.hold_dur) || 0); rec_dur = FAST ? 3 : (Number(window.rec_dur) || 0);
    psychoJS.experiment.addData('stim_start_clock', clockNow());
    hold_marked = false;
    stim_text_show.setText(stim_text);
    psychoJS.experiment.addData('stim_text.started', globalClock.getTime());
    stim_textMaxDuration = null
    // keep track of which components have finished
    stim_textComponents = [];
    stim_textComponents.push(stim_text_show);
    
    for (const thisComponent of stim_textComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function stim_textRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'stim_text' ---
    // get current time
    t = stim_textClock.getTime();
    photo_marker.setAutoDraw(t < MARKER_DUR);
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from mark_text
    if (!hold_marked && t >= stim_dur) { psychoJS.experiment.addData('hold_start_clock', clockNow()); hold_marked = true; }
    
    // *stim_text_show* updates
    if (t >= 0.0 && stim_text_show.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      stim_text_show.tStart = t;  // (not accounting for frame time here)
      stim_text_show.frameNStart = frameN;  // exact frame index
      
      stim_text_show.setAutoDraw(true);
    }
    
    
    // if stim_text_show is active this frame...
    if (stim_text_show.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + (stim_dur + hold_dur) - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (stim_text_show.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      stim_text_show.tStop = t;  // not accounting for scr refresh
      stim_text_show.frameNStop = frameN;  // exact frame index
      // update status
      stim_text_show.status = PsychoJS.Status.FINISHED;
      stim_text_show.setAutoDraw(false);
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
    for (const thisComponent of stim_textComponents)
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


function stim_textRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'stim_text' ---
    for (const thisComponent of stim_textComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    photo_marker.setAutoDraw(false);
    psychoJS.experiment.addData('stim_text.stopped', globalClock.getTime());
    // Run 'End Routine' code from mark_text
    psychoJS.experiment.addData('hold_end_clock', clockNow());
    // the Routine "stim_text" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var stim_imageMaxDurationReached;
var img_size;
var stim_imageMaxDuration;
var stim_imageComponents;
function stim_imageRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'stim_image' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    stim_imageClock.reset();
    routineTimer.reset();
    stim_imageMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from size_image
    stim_dur = FAST ? 3 : (Number(window.stim_dur) || 0); hold_dur = FAST ? 3 : (Number(window.hold_dur) || 0); rec_dur = FAST ? 3 : (Number(window.rec_dur) || 0);
    const _im = psychoJS.serverManager.getResource(stim_file);
    const _r = _im.naturalWidth / _im.naturalHeight;
    img_size = _r < 1.9 ? [0.85 * _r, 0.85] : [1.6, 1.6 / _r];
    psychoJS.experiment.addData('stim_start_clock', clockNow());
    hold_marked = false;
    stim_image_show.setSize(img_size);
    stim_image_show.setImage(stim_file);
    psychoJS.experiment.addData('stim_image.started', globalClock.getTime());
    stim_imageMaxDuration = null
    // keep track of which components have finished
    stim_imageComponents = [];
    stim_imageComponents.push(stim_image_show);
    
    for (const thisComponent of stim_imageComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function stim_imageRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'stim_image' ---
    // get current time
    t = stim_imageClock.getTime();
    photo_marker.setAutoDraw(t < MARKER_DUR);
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from size_image
    if (!hold_marked && t >= stim_dur) { psychoJS.experiment.addData('hold_start_clock', clockNow()); hold_marked = true; }
    
    // *stim_image_show* updates
    if (t >= 0.0 && stim_image_show.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      stim_image_show.tStart = t;  // (not accounting for frame time here)
      stim_image_show.frameNStart = frameN;  // exact frame index
      
      stim_image_show.setAutoDraw(true);
    }
    
    
    // if stim_image_show is active this frame...
    if (stim_image_show.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + (stim_dur + hold_dur) - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (stim_image_show.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      stim_image_show.tStop = t;  // not accounting for scr refresh
      stim_image_show.frameNStop = frameN;  // exact frame index
      // update status
      stim_image_show.status = PsychoJS.Status.FINISHED;
      stim_image_show.setAutoDraw(false);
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
    for (const thisComponent of stim_imageComponents)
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


function stim_imageRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'stim_image' ---
    for (const thisComponent of stim_imageComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    photo_marker.setAutoDraw(false);
    psychoJS.experiment.addData('stim_image.stopped', globalClock.getTime());
    // Run 'End Routine' code from size_image
    psychoJS.experiment.addData('hold_end_clock', clockNow());
    // the Routine "stim_image" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var stim_audioMaxDurationReached;
var stim_audioMaxDuration;
var stim_audioComponents;
function stim_audioRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'stim_audio' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    stim_audioClock.reset();
    routineTimer.reset();
    stim_audioMaxDurationReached = false;
    // update component parameters for each repeat
    stim_sound.isFinished = false;
    stim_sound.setValue(stim_file);
    stim_sound.setVolume(1.0);
    // Run 'Begin Routine' code from mark_audio
    stim_dur = FAST ? 3 : (Number(window.stim_dur) || 0); hold_dur = FAST ? 3 : (Number(window.hold_dur) || 0); rec_dur = FAST ? 3 : (Number(window.rec_dur) || 0);
    psychoJS.experiment.addData('stim_start_clock', clockNow());
    psychoJS.experiment.addData('stim_audio.started', globalClock.getTime());
    stim_audioMaxDuration = null
    // keep track of which components have finished
    stim_audioComponents = [];
    stim_audioComponents.push(fix_audio);
    stim_audioComponents.push(stim_sound);
    
    for (const thisComponent of stim_audioComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function stim_audioRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'stim_audio' ---
    // get current time
    t = stim_audioClock.getTime();
    photo_marker.setAutoDraw(t < MARKER_DUR);
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *fix_audio* updates
    if (t >= 0.0 && fix_audio.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      fix_audio.tStart = t;  // (not accounting for frame time here)
      fix_audio.frameNStart = frameN;  // exact frame index
      
      fix_audio.setAutoDraw(true);
    }
    
    
    // if fix_audio is active this frame...
    if (fix_audio.status === PsychoJS.Status.STARTED) {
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
    for (const thisComponent of stim_audioComponents)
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


function stim_audioRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'stim_audio' ---
    for (const thisComponent of stim_audioComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    photo_marker.setAutoDraw(false);
    psychoJS.experiment.addData('stim_audio.stopped', globalClock.getTime());
    stim_sound.stop();  // ensure sound has stopped at end of Routine
    // Run 'End Routine' code from mark_audio
    psychoJS.experiment.addData('stim_end_clock', clockNow());
    // the Routine "stim_audio" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var stim_videoMaxDurationReached;
var stim_videoMaxDuration;
var stim_videoComponents;
function stim_videoRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'stim_video' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    stim_videoClock.reset();
    routineTimer.reset();
    stim_videoMaxDurationReached = false;
    // update component parameters for each repeat
    stim_movie.setMovie(stim_file);
    // Run 'Begin Routine' code from mark_video
    stim_dur = FAST ? 3 : (Number(window.stim_dur) || 0); hold_dur = FAST ? 3 : (Number(window.hold_dur) || 0); rec_dur = FAST ? 3 : (Number(window.rec_dur) || 0);
    psychoJS.experiment.addData('stim_start_clock', clockNow());
    psychoJS.experiment.addData('stim_video.started', globalClock.getTime());
    stim_videoMaxDuration = null
    // keep track of which components have finished
    stim_videoComponents = [];
    stim_videoComponents.push(stim_movie);
    
    for (const thisComponent of stim_videoComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function stim_videoRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'stim_video' ---
    // get current time
    t = stim_videoClock.getTime();
    photo_marker.setAutoDraw(t < MARKER_DUR);
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *stim_movie* updates
    if (t >= 0.0 && stim_movie.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      stim_movie.tStart = t;  // (not accounting for frame time here)
      stim_movie.frameNStart = frameN;  // exact frame index
      
      stim_movie.setAutoDraw(true);
      stim_movie.play();
    }
    
    if (stim_movie.status === PsychoJS.Status.FINISHED) {  // force-end the Routine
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
    for (const thisComponent of stim_videoComponents)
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


function stim_videoRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'stim_video' ---
    for (const thisComponent of stim_videoComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    photo_marker.setAutoDraw(false);
    psychoJS.experiment.addData('stim_video.stopped', globalClock.getTime());
    stim_movie.stop();  // ensure movie has stopped at end of Routine
    // Run 'End Routine' code from mark_video
    psychoJS.experiment.addData('stim_end_clock', clockNow());
    // the Routine "stim_video" was not non-slip safe, so reset the non-slip timer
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
    stim_dur = FAST ? 3 : (Number(window.stim_dur) || 0); hold_dur = FAST ? 3 : (Number(window.hold_dur) || 0); rec_dur = FAST ? 3 : (Number(window.rec_dur) || 0);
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


var ratingMaxDurationReached;
var can_confirm;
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
    // Run 'Begin Routine' code from skip_question
    if (q_id === 'imagine' && !ask_imagine) { continueRoutine = false; }
    question_text.setText(question);
    rate_slider.reset()
    anchor_low_show.setText(anchor_low);
    anchor_high_show.setText(anchor_high);
    hint_text.setText(hint);
    // Run 'Begin Routine' code from confirm_gate
    can_confirm = false;
    confirm_key.keys = undefined;
    confirm_key.rt = undefined;
    _confirm_key_allKeys = [];
    psychoJS.experiment.addData('rating.started', globalClock.getTime());
    ratingMaxDuration = null
    // keep track of which components have finished
    ratingComponents = [];
    ratingComponents.push(question_text);
    ratingComponents.push(rate_slider);
    ratingComponents.push(anchor_low_show);
    ratingComponents.push(anchor_high_show);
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
    if (((q_type == 'scale')) && rate_slider.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rate_slider.tStart = t;  // (not accounting for frame time here)
      rate_slider.frameNStart = frameN;  // exact frame index
      
      rate_slider.setAutoDraw(true);
    }
    
    
    // if rate_slider is active this frame...
    if (rate_slider.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *anchor_low_show* updates
    if (t >= 0.0 && anchor_low_show.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      anchor_low_show.tStart = t;  // (not accounting for frame time here)
      anchor_low_show.frameNStart = frameN;  // exact frame index
      
      anchor_low_show.setAutoDraw(true);
    }
    
    
    // if anchor_low_show is active this frame...
    if (anchor_low_show.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *anchor_high_show* updates
    if (t >= 0.0 && anchor_high_show.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      anchor_high_show.tStart = t;  // (not accounting for frame time here)
      anchor_high_show.frameNStart = frameN;  // exact frame index
      
      anchor_high_show.setAutoDraw(true);
    }
    
    
    // if anchor_high_show is active this frame...
    if (anchor_high_show.status === PsychoJS.Status.STARTED) {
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
    
    // Run 'Each Frame' code from confirm_gate
    const _rt = rate_slider.getRating();
    can_confirm = (q_type === 'verbal') || (_rt !== undefined && _rt !== null);
    
    // *confirm_key* updates
    if ((can_confirm) && confirm_key.status === PsychoJS.Status.NOT_STARTED) {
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
    // Run 'Begin Routine' code from mark_rec
    stim_dur = FAST ? 3 : (Number(window.stim_dur) || 0); hold_dur = FAST ? 3 : (Number(window.hold_dur) || 0); rec_dur = FAST ? 3 : (Number(window.rec_dur) || 0);
    psychoJS.experiment.addData('rec_start_clock', clockNow());
    psychoJS.experiment.addData('recovery.started', globalClock.getTime());
    recoveryMaxDuration = null
    // keep track of which components have finished
    recoveryComponents = [];
    recoveryComponents.push(rec_text);
    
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
    
    // *rec_text* updates
    if (t >= 0.0 && rec_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rec_text.tStart = t;  // (not accounting for frame time here)
      rec_text.frameNStart = frameN;  // exact frame index
      
      rec_text.setAutoDraw(true);
    }
    
    
    // if rec_text is active this frame...
    if (rec_text.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + rec_dur - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (rec_text.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      rec_text.tStop = t;  // not accounting for scr refresh
      rec_text.frameNStop = frameN;  // exact frame index
      // update status
      rec_text.status = PsychoJS.Status.FINISHED;
      rec_text.setAutoDraw(false);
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
    // Run 'End Routine' code from mark_rec
    psychoJS.experiment.addData('rec_end_clock', clockNow());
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
