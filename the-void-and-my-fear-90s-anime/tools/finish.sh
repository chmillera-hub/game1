#!/bin/bash
# frames + sound -> one phone-friendly mp4 (two passes, about 23 MB; aq-mode 3 gives the dark areas more of the data)
set -e; cd "$(dirname "$0")/.."; O=${1:-the-void-and-my-fear-45s.mp4}; n=$(ls out/frames/*.jpg | wc -l); [ "$n" = 1080 ] || { echo "only $n of 1080 frames"; exit 1; }
A=audio/mix.wav; [ -f "$A" ] || A=audio/stems/mix.m4a
V="-framerate 24 -i out/frames/%05d.jpg"; X="-vf scale=in_range=pc:out_range=tv,format=yuv420p -c:v libx264 -preset slow -tune film -x264-params aq-mode=3:aq-strength=0.9 -profile:v high -b:v 4000k -maxrate 9000k -bufsize 12000k -color_range tv"
ffmpeg -y -loglevel error $V $X -pass 1 -passlogfile out/x264 -an -f null /dev/null
ffmpeg -y -loglevel error $V -i "$A" $X -pass 2 -passlogfile out/x264 -c:a aac -b:a 192k -ar 48000 -t 45 -movflags +faststart "$O"
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,nb_frames,r_frame_rate,pix_fmt -of default=nw=1 "$O"
