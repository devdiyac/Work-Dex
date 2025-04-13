/**
 * Enhanced sound effects utility for the application
 */

// Create a singleton AudioContext to improve performance
let audioContext;

// Sound cache to prevent reloading sounds
const soundCache = {};

/**
 * Initialize the AudioContext (must be called after user interaction)
 */
export const initAudioContext = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
};

/**
 * Play a sound effect if sound is enabled in settings
 * @param {string} soundType - Type of sound to play 
 * @param {boolean} soundsEnabled - Whether sounds are enabled in settings
 * @param {object} options - Additional options
 */
export const playSound = (soundType, soundsEnabled, options = {}) => {
  if (!soundsEnabled) return;
  
  // Default options
  const config = {
    volume: options.volume || 0.5,
    pitch: options.pitch || 1.0,
    delay: options.delay || 0
  };
  
  try {
    // Map sound types to their audio files and backup synthesized sounds
    const soundMap = {
      taskComplete: {
        file: '/sounds/task-complete.mp3',
        synth: {
          type: 'success',
          frequency: [600, 800],
          duration: 300
        }
      },
      studyGoalComplete: {
        file: '/sounds/study-complete.mp3',
        synth: {
          type: 'achievement',
          frequency: [500, 700, 900],
          duration: 400
        }
      },
      notification: {
        file: '/sounds/notification.mp3',
        synth: {
          type: 'notification',
          frequency: [700],
          duration: 200
        }
      },
      buttonClick: {
        file: '/sounds/button-click.mp3',
        synth: {
          type: 'click',
          frequency: [400],
          duration: 100
        }
      },
      error: {
        file: '/sounds/error.mp3',
        synth: {
          type: 'error',
          frequency: [300, 200],
          duration: 300
        }
      }
    };
    
    const sound = soundMap[soundType] || soundMap.notification;
    
    // Try to play the audio file first
    playAudioFile(sound.file, config).catch(err => {
      console.log('Falling back to synthesized sound:', err);
      generateSynthSound(sound.synth, config);
    });
    
  } catch (error) {
    console.log('Sound playback not supported:', error);
  }
};

/**
 * Play an audio file with the given configuration
 */
const playAudioFile = async (filePath, config) => {
  // Try using the cache first
  if (!soundCache[filePath]) {
    try {
      // Create an audio buffer source from the file
      const response = await fetch(filePath);
      const arrayBuffer = await response.arrayBuffer();
      
      // Initialize audio context if needed (must happen after user interaction)
      if (!audioContext) {
        initAudioContext();
      }
      
      const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
      soundCache[filePath] = audioBuffer;
    } catch (error) {
      // If we can't load or decode the file, fall back to Audio element
      const audio = new Audio(filePath);
      audio.volume = config.volume;
      return audio.play();
    }
  }
  
  // If we have the decoded audio in cache, play it through the AudioContext
  if (soundCache[filePath] && audioContext) {
    const source = audioContext.createBufferSource();
    source.buffer = soundCache[filePath];
    
    // Create a gain node for volume control
    const gainNode = audioContext.createGain();
    gainNode.gain.value = config.volume;
    
    // Connect the nodes
    source.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Adjust playback rate (pitch)
    source.playbackRate.value = config.pitch;
    
    // Start playing with delay
    source.start(audioContext.currentTime + (config.delay / 1000));
    return Promise.resolve();
  }
  
  // Fallback to basic Audio element if all else fails
  const audio = new Audio(filePath);
  audio.volume = config.volume;
  return audio.play();
};

/**
 * Generate a synthesized sound using oscillators when audio files aren't available
 */
const generateSynthSound = (synthData, config) => {
  try {
    // Initialize audio context if needed
    if (!audioContext) {
      initAudioContext();
    }
    
    // Create sounds based on the type
    switch (synthData.type) {
      case 'success':
        playSuccessSound(synthData, config);
        break;
      case 'achievement':
        playAchievementSound(synthData, config);
        break;
      case 'notification':
        playNotificationSound(synthData, config);
        break;
      case 'click':
        playClickSound(synthData, config);
        break;
      case 'error':
        playErrorSound(synthData, config);
        break;
      default:
        playNotificationSound(synthData, config);
    }
  } catch (error) {
    console.log('Synthesized sound failed:', error);
  }
};

/**
 * Play a success sound (rising tone)
 */
const playSuccessSound = (synthData, config) => {
  const startFreq = synthData.frequency[0];
  const endFreq = synthData.frequency[1];
  const duration = synthData.duration;
  
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(startFreq, audioContext.currentTime);
  oscillator.frequency.linearRampToValueAtTime(endFreq, audioContext.currentTime + (duration / 1000));
  
  gainNode.gain.setValueAtTime(0, audioContext.currentTime);
  gainNode.gain.linearRampToValueAtTime(config.volume, audioContext.currentTime + 0.05);
  gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + (duration / 1000));
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.start();
  oscillator.stop(audioContext.currentTime + (duration / 1000));
};

/**
 * Play an achievement sound (chord arpeggio)
 */
const playAchievementSound = (synthData, config) => {
  const notes = synthData.frequency;
  const duration = synthData.duration;
  const noteDuration = duration / notes.length;
  
  notes.forEach((freq, index) => {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.type = 'triangle';
    oscillator.frequency.value = freq;
    
    gainNode.gain.setValueAtTime(0, audioContext.currentTime + (index * noteDuration / 1000));
    gainNode.gain.linearRampToValueAtTime(config.volume, audioContext.currentTime + (index * noteDuration / 1000) + 0.01);
    gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + ((index + 1) * noteDuration / 1000));
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + (duration / 1000));
  });
};

/**
 * Play a notification sound (simple ping)
 */
const playNotificationSound = (synthData, config) => {
  const freq = synthData.frequency[0];
  const duration = synthData.duration;
  
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.type = 'sine';
  oscillator.frequency.value = freq;
  
  gainNode.gain.setValueAtTime(0, audioContext.currentTime);
  gainNode.gain.linearRampToValueAtTime(config.volume, audioContext.currentTime + 0.01);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + (duration / 1000));
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.start();
  oscillator.stop(audioContext.currentTime + (duration / 1000));
};

/**
 * Play a click sound (short tick)
 */
const playClickSound = (synthData, config) => {
  const freq = synthData.frequency[0];
  const duration = synthData.duration;
  
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.type = 'square';
  oscillator.frequency.value = freq;
  
  gainNode.gain.setValueAtTime(config.volume, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + (duration / 1000));
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.start();
  oscillator.stop(audioContext.currentTime + (duration / 1000));
};

/**
 * Play an error sound (descending tone)
 */
const playErrorSound = (synthData, config) => {
  const startFreq = synthData.frequency[0];
  const endFreq = synthData.frequency[1];
  const duration = synthData.duration;
  
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.type = 'sawtooth';
  oscillator.frequency.setValueAtTime(startFreq, audioContext.currentTime);
  oscillator.frequency.linearRampToValueAtTime(endFreq, audioContext.currentTime + (duration / 1000));
  
  gainNode.gain.setValueAtTime(0, audioContext.currentTime);
  gainNode.gain.linearRampToValueAtTime(config.volume, audioContext.currentTime + 0.02);
  gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + (duration / 1000));
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.start();
  oscillator.stop(audioContext.currentTime + (duration / 1000));
}; 