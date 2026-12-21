import sys,numpy as np,soundfile as sf
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
m=WhisperModel('base.en',device='cpu',compute_type='int8',cpu_threads=2)
for f in sys.argv[1:]:
    a,_=sf.read(f); a=a.mean(1) if a.ndim>1 else a
    a=resample_poly(np.concatenate([a,np.zeros(24000)]),1,3).astype('float32')
    print(f,' | '.join(f'{s.start:.1f}-{s.end:.1f} {s.text}' for s in m.transcribe(a,language='en',beam_size=5)[0]))
