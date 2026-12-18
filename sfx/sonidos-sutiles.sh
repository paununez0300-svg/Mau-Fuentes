#!/bin/bash
# Sonidos sutiles que Pau prefiere (dic 2026): click, typewriting, camera shutter y whoosh.
# Hechos con ffmpeg (sin derechos), imitando el carácter de su referencia: cortos, brillantes y bajitos.
cd "$(dirname "$0")/sutiles"
A="-loglevel error -y"
# click: tic seco y agudo (~9.5 kHz), 40 ms
ffmpeg $A -f lavfi -i "anoisesrc=d=0.04:c=white:a=1:seed=3" -f lavfi -i "aevalsrc='0.6*sin(2*PI*9500*t)*exp(-180*t)':s=48000:d=0.04" -filter_complex "[0]bandpass=f=9000:width_type=q:w=1.2,volume='exp(-150*t)':eval=frame[n];[n][1]amix=inputs=2:normalize=0,highpass=f=3000,volume=0.9" -ar 48000 -ac 1 click.wav
# typewriting: tecla con golpe corto (agudo + cuerpo grave muy leve), 60 ms
ffmpeg $A -f lavfi -i "anoisesrc=d=0.06:c=white:a=1:seed=7" -f lavfi -i "aevalsrc='0.35*sin(2*PI*180*t)*exp(-90*t)':s=48000:d=0.06" -filter_complex "[0]bandpass=f=5200:width_type=q:w=0.9,volume='exp(-110*t)':eval=frame[n];[n][1]amix=inputs=2:normalize=0,volume=1.0" -ar 48000 -ac 1 tecla.wav
# camera shutter: dos clics mecánicos (abre y cierra), 170 ms
ffmpeg $A -f lavfi -i "anoisesrc=d=0.17:c=white:a=1:seed=11" -af "bandpass=f=4800:width_type=q:w=0.7,volume='if(lt(t,0.03),exp(-90*t),if(between(t,0.1,0.14),0.8*exp(-90*(t-0.1)),0))':eval=frame,highpass=f=2000,volume=1.1" -ar 48000 -ac 1 shutter.wav
# whoosh: aire suave que sube y baja, 350 ms
ffmpeg $A -f lavfi -i "anoisesrc=d=0.35:c=pink:a=0.9:seed=5" -af "highpass=f=600,lowpass=f=7000,volume='sin(PI*t/0.35)^3':eval=frame,afade=t=out:st=0.28:d=0.07,volume=1.4" -ar 48000 -ac 1 whoosh.wav
ls
