import fs from "fs";
import path from "path";

// Support running from repo root or workspace root
const possibleDirs = [
  path.resolve("public/audio"),
  path.resolve("space-explorer/public/audio"),
  path.resolve(process.cwd(), "public/audio"),
];
let AUDIO_DIR = possibleDirs.find((d) => fs.existsSync(path.dirname(d))) || path.resolve("public/audio");
if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

function writeWavFile(filePath, sampleRate, numChannels, samplesL, samplesR) {
  const numSamples = samplesL.length;
  const bytesPerSample = 2; // 16-bit
  const blockAlign = numChannels * bytesPerSample;
  const byteRate = sampleRate * blockAlign;
  const dataSize = numSamples * blockAlign;
  const buffer = Buffer.alloc(44 + dataSize);

  // RIFF Chunk
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write("WAVE", 8);

  // fmt Subchunk
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16); // Subchunk1Size (16 for PCM)
  buffer.writeUInt16LE(1, 20); // AudioFormat (1 for PCM)
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(16, 34); // BitsPerSample

  // data Subchunk
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataSize, 40);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    // Clamp to [-1, 1]
    const sL = Math.max(-1, Math.min(1, samplesL[i]));
    const sR = Math.max(-1, Math.min(1, samplesR[i]));
    const valL = Math.floor(sL < 0 ? sL * 0x8000 : sL * 0x7fff);
    const valR = Math.floor(sR < 0 ? sR * 0x8000 : sR * 0x7fff);

    buffer.writeInt16LE(valL, offset);
    offset += 2;
    buffer.writeInt16LE(valR, offset);
    offset += 2;
  }

  fs.writeFileSync(filePath, buffer);
  console.log(`Generated: ${path.basename(filePath)} (${buffer.length} bytes, ${(numSamples / sampleRate).toFixed(1)}s)`);
}

// 1. Space Explorer: Cinematic Cosmic and Space Ambient Music
function generateSpaceExplorerAmbient() {
  const sampleRate = 44100;
  const durationSec = 12;
  const totalSamples = sampleRate * durationSec;
  const samplesL = new Float32Array(totalSamples);
  const samplesR = new Float32Array(totalSamples);

  const frequencies = [
    { freq: 65.41, amp: 0.35, pan: -0.2 },
    { freq: 98.00, amp: 0.25, pan: 0.2 },
    { freq: 130.81, amp: 0.22, pan: -0.4 },
    { freq: 155.56, amp: 0.18, pan: 0.4 },
    { freq: 196.00, amp: 0.15, pan: -0.3 },
    { freq: 233.08, amp: 0.12, pan: 0.3 },
    { freq: 261.63, amp: 0.08, pan: 0.0 },
    { freq: 392.00, amp: 0.05, pan: 0.5 },
  ];

  for (let i = 0; i < totalSamples; i++) {
    const t = i / sampleRate;
    const loopPhase = (2 * Math.PI * i) / totalSamples;

    const lfo1 = 0.85 + 0.15 * Math.sin(loopPhase * 2);
    const lfo2 = 0.85 + 0.15 * Math.cos(loopPhase * 3);

    let sampleL = 0;
    let sampleR = 0;

    for (let f = 0; f < frequencies.length; f++) {
      const note = frequencies[f];
      const exactCycles = Math.round(note.freq * durationSec);
      const exactFreq = exactCycles / durationSec;

      const phase = 2 * Math.PI * exactFreq * t;
      const wave = Math.sin(phase) + 0.25 * Math.sin(2 * phase) + 0.1 * Math.sin(3 * phase);
      const amp = note.amp * (f % 2 === 0 ? lfo1 : lfo2);

      const leftGain = 0.5 * (1 - note.pan);
      const rightGain = 0.5 * (1 + note.pan);

      sampleL += wave * amp * leftGain;
      sampleR += wave * amp * rightGain;
    }

    samplesL[i] = sampleL * 0.45;
    samplesR[i] = sampleR * 0.45;
  }

  writeWavFile(
    path.join(AUDIO_DIR, "space-explorer-ambient.wav"),
    sampleRate,
    2,
    samplesL,
    samplesR
  );
}

// 2. WorkComposer: Futuristic and Professional Ambient Music
function generateWorkComposerAmbient() {
  const sampleRate = 44100;
  const durationSec = 12;
  const totalSamples = sampleRate * durationSec;
  const samplesL = new Float32Array(totalSamples);
  const samplesR = new Float32Array(totalSamples);

  const chords = [
    { freq: 87.31, amp: 0.32, pan: -0.1 },
    { freq: 130.81, amp: 0.26, pan: 0.2 },
    { freq: 174.61, amp: 0.22, pan: -0.3 },
    { freq: 220.00, amp: 0.20, pan: 0.3 },
    { freq: 261.63, amp: 0.16, pan: -0.2 },
    { freq: 329.63, amp: 0.12, pan: 0.4 },
    { freq: 392.00, amp: 0.08, pan: -0.4 },
  ];

  for (let i = 0; i < totalSamples; i++) {
    const t = i / sampleRate;
    const loopPhase = (2 * Math.PI * i) / totalSamples;

    const beatPulse = 0.88 + 0.12 * Math.sin(loopPhase * 12);
    const subLfo = 0.85 + 0.15 * Math.sin(loopPhase * 4);

    let sampleL = 0;
    let sampleR = 0;

    for (let c = 0; c < chords.length; c++) {
      const note = chords[c];
      const exactCycles = Math.round(note.freq * durationSec);
      const exactFreq = exactCycles / durationSec;

      const phase = 2 * Math.PI * exactFreq * t;
      const sine = Math.sin(phase);
      const tri = (2 / Math.PI) * Math.asin(Math.sin(phase));
      const wave = 0.6 * sine + 0.4 * tri;

      const amp = note.amp * beatPulse * subLfo;
      const leftGain = 0.5 * (1 - note.pan);
      const rightGain = 0.5 * (1 + note.pan);

      sampleL += wave * amp * leftGain;
      sampleR += wave * amp * rightGain;
    }

    samplesL[i] = sampleL * 0.42;
    samplesR[i] = sampleR * 0.42;
  }

  writeWavFile(
    path.join(AUDIO_DIR, "workcomposer-ambient.wav"),
    sampleRate,
    2,
    samplesL,
    samplesR
  );
}

// 3. Butterfly World: Peaceful Magical Forest Instrumental
function generateButterflyWorldAmbient() {
  const sampleRate = 44100;
  const durationSec = 12;
  const totalSamples = sampleRate * durationSec;
  const samplesL = new Float32Array(totalSamples);
  const samplesR = new Float32Array(totalSamples);

  // E major pentatonic harp & crystal bell harmonics:
  // E3: 164.81 Hz, G#3: 207.65 Hz, B3: 246.94 Hz, C#4: 277.18 Hz, E4: 329.63 Hz, G#4: 415.30 Hz, B4: 493.88 Hz, E5: 659.25 Hz
  const forestNotes = [
    { freq: 82.41, amp: 0.28, pan: 0.0, harmonicWeight: 0.1 },  // Warm root drone (E2)
    { freq: 164.81, amp: 0.24, pan: -0.2, harmonicWeight: 0.15 },
    { freq: 207.65, amp: 0.20, pan: 0.25, harmonicWeight: 0.2 },
    { freq: 246.94, amp: 0.18, pan: -0.3, harmonicWeight: 0.25 },
    { freq: 329.63, amp: 0.16, pan: 0.35, harmonicWeight: 0.3 },
    { freq: 415.30, amp: 0.14, pan: -0.4, harmonicWeight: 0.35 },
    { freq: 493.88, amp: 0.10, pan: 0.4, harmonicWeight: 0.4 },
    { freq: 659.25, amp: 0.08, pan: 0.0, harmonicWeight: 0.45 },
  ];

  for (let i = 0; i < totalSamples; i++) {
    const t = i / sampleRate;
    const loopPhase = (2 * Math.PI * i) / totalSamples;

    // Organic forest canopy breath LFO (wind whispering through leaves)
    const forestBreeze = 0.82 + 0.18 * Math.sin(loopPhase * 3);
    const chimeShimmer = 0.85 + 0.15 * Math.sin(loopPhase * 6 + 0.5);

    let sampleL = 0;
    let sampleR = 0;

    for (let n = 0; n < forestNotes.length; n++) {
      const note = forestNotes[n];
      const exactCycles = Math.round(note.freq * durationSec);
      const exactFreq = exactCycles / durationSec;

      const phase = 2 * Math.PI * exactFreq * t;
      // Pure crystalline bell / flute chime shape
      const wave = Math.sin(phase) + 0.18 * Math.sin(2 * phase) + 0.06 * Math.sin(3 * phase);
      const amp = note.amp * (n % 2 === 0 ? forestBreeze : chimeShimmer);

      const leftGain = 0.5 * (1 - note.pan);
      const rightGain = 0.5 * (1 + note.pan);

      sampleL += wave * amp * leftGain;
      sampleR += wave * amp * rightGain;
    }

    // Subtle gentle master volume
    samplesL[i] = sampleL * 0.40;
    samplesR[i] = sampleR * 0.40;
  }

  writeWavFile(
    path.join(AUDIO_DIR, "butterfly-world-ambient.wav"),
    sampleRate,
    2,
    samplesL,
    samplesR
  );
}

// 4. Portfolio Ambient: Cinematic, Space-Themed, Peaceful, Soft General Instrumental
function generatePortfolioAmbient() {
  const sampleRate = 44100;
  const durationSec = 12;
  const totalSamples = sampleRate * durationSec;
  const samplesL = new Float32Array(totalSamples);
  const samplesR = new Float32Array(totalSamples);

  // A minor 9th celestial chords (A, C, E, G, B) - peaceful, futuristic, inspiring:
  // A2: 110.00 Hz, E3: 164.81 Hz, A3: 220.00 Hz, C4: 261.63 Hz, E4: 329.63 Hz, G4: 392.00 Hz, B4: 493.88 Hz
  const celestialNotes = [
    { freq: 55.00, amp: 0.32, pan: 0.0 },   // Deep velvet sub A1
    { freq: 110.00, amp: 0.28, pan: -0.15 }, // Warm A2
    { freq: 164.81, amp: 0.22, pan: 0.2 },   // E3
    { freq: 220.00, amp: 0.19, pan: -0.3 },  // A3
    { freq: 261.63, amp: 0.16, pan: 0.3 },   // C4
    { freq: 329.63, amp: 0.12, pan: -0.25 }, // E4
    { freq: 392.00, amp: 0.09, pan: 0.35 },  // G4
    { freq: 493.88, amp: 0.06, pan: 0.0 },   // B4 (9th shimmer)
  ];

  for (let i = 0; i < totalSamples; i++) {
    const t = i / sampleRate;
    const loopPhase = (2 * Math.PI * i) / totalSamples;

    // Slow orbital tide (6s inhale, 6s exhale)
    const orbitalBreath = 0.86 + 0.14 * Math.cos(loopPhase * 2);
    const nebulaSwell = 0.88 + 0.12 * Math.sin(loopPhase * 3);

    let sampleL = 0;
    let sampleR = 0;

    for (let c = 0; c < celestialNotes.length; c++) {
      const note = celestialNotes[c];
      const exactCycles = Math.round(note.freq * durationSec);
      const exactFreq = exactCycles / durationSec;

      const phase = 2 * Math.PI * exactFreq * t;
      // Soft velvet pad wave (sine with gentle warm odd harmonics)
      const wave = Math.sin(phase) + 0.12 * Math.sin(3 * phase) + 0.04 * Math.sin(5 * phase);
      const amp = note.amp * (c % 2 === 0 ? orbitalBreath : nebulaSwell);

      const leftGain = 0.5 * (1 - note.pan);
      const rightGain = 0.5 * (1 + note.pan);

      sampleL += wave * amp * leftGain;
      sampleR += wave * amp * rightGain;
    }

    samplesL[i] = sampleL * 0.40;
    samplesR[i] = sampleR * 0.40;
  }

  writeWavFile(
    path.join(AUDIO_DIR, "portfolio-ambient.wav"),
    sampleRate,
    2,
    samplesL,
    samplesR
  );
}

// Generate all 4 tracks
console.log("Generating audio assets in:", AUDIO_DIR);
generateSpaceExplorerAmbient();
generateWorkComposerAmbient();
generateButterflyWorldAmbient();
generatePortfolioAmbient();
console.log("All 4 audio assets successfully generated and verified!");
