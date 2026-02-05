'use client';

// Helper function to convert an AudioBuffer to a WAV Blob.
function bufferToWave(abuffer: AudioBuffer, len: number): Blob {
  const numOfChan = abuffer.numberOfChannels;
  const length = len * numOfChan * 2 + 44;
  const buffer = new ArrayBuffer(length);
  const view = new DataView(buffer);
  const channels: Float32Array[] = [];
  let i: number;
  let sample: number;
  let offset = 0;
  let pos = 0;

  // Function to write a 16-bit integer
  const setUint16 = (data: number) => {
    view.setUint16(pos, data, true);
    pos += 2;
  };

  // Function to write a 32-bit integer
  const setUint32 = (data: number) => {
    view.setUint32(pos, data, true);
    pos += 4;
  };

  // Write the WAV container
  setUint32(0x46464952); // "RIFF"
  setUint32(length - 8); // file length - 8
  setUint32(0x45564157); // "WAVE"

  // Write the "fmt " chunk
  setUint32(0x20746d66); // "fmt "
  setUint32(16); // chunk length
  setUint16(1); // PCM
  setUint16(numOfChan);
  setUint32(abuffer.sampleRate);
  setUint32(abuffer.sampleRate * 2 * numOfChan); // byte rate
  setUint16(numOfChan * 2); // block align
  setUint16(16); // bits per sample

  // Write the "data" chunk
  setUint32(0x61746164); // "data"
  setUint32(length - pos - 4); // chunk length

  // Get the channel data
  for (i = 0; i < abuffer.numberOfChannels; i++) {
    channels.push(abuffer.getChannelData(i));
  }

  // Interleave the channel data
  while (pos < length) {
    for (i = 0; i < numOfChan; i++) {
      sample = Math.max(-1, Math.min(1, channels[i][offset])); // clamp
      sample = (0.5 + sample < 0 ? sample * 32768 : sample * 32767) | 0; // scale to 16-bit signed int
      view.setInt16(pos, sample, true); // write the 16-bit sample
      pos += 2;
    }
    offset++; // next source sample
  }

  return new Blob([buffer], { type: "audio/wav" });
}

/**
 * Extracts the audio track from a video file and returns it as a WAV Blob.
 * This function works in the browser using the Web Audio API.
 * @param videoFile The video file (e.g., from an <input type="file">).
 * @returns A Promise that resolves with a WAV audio Blob.
 */
export async function extractAudioFromVideo(videoFile: File): Promise<Blob> {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const arrayBuffer = await videoFile.arrayBuffer();
  
  // Decode the audio data from the video file buffer
  const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
  
  // Convert the decoded AudioBuffer to a WAV Blob
  return bufferToWave(audioBuffer, audioBuffer.length);
}
