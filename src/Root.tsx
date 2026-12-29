import React from "react";
import { Composition, Folder } from "remotion";
import {
  MotoEdit,
  buildSequenceLayout,
  type MotoEditProps,
} from "./compositions/MotoEdit";
import {
  DEFAULT_MUSIC_FILE,
  DEFAULT_MUSIC_START_SEC,
  DEFAULT_TIMELINE,
} from "./data/timeline-default";
import { EYEFUNK_V2_TIMELINE } from "./data/timeline-eyefunk-v2";
import {
  V2_CLEANPUNCH_PARTE1,
  V2_CLEANPUNCH_PARTE2_45S,
  V2_PARTE1_MUSIC_START_SEC,
  V2_PARTE2_MUSIC_START_SEC,
} from "./data/timeline-v2-cleanpunch";
import {
  VIDEO2_MUSIC_FILE,
  VIDEO2_MUSIC_START_SEC,
  VIDEO2_TIMELINE,
} from "./data/timeline-video2";
import { STYLE_LIST } from "./styles/catalog";

const FPS = 30;
const WIDTH = 1080;
const HEIGHT = 1920;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Video1-EyeFunk">
        <Composition<any, MotoEditProps>
          id="EyeFunk-V2-CleanPunch"
          component={MotoEdit}
          durationInFrames={
            buildSequenceLayout("clean-beat-cuts", FPS, EYEFUNK_V2_TIMELINE)
              .totalFrames
          }
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            styleId: "clean-beat-cuts",
            musicFile: DEFAULT_MUSIC_FILE,
            musicStartFromSec: DEFAULT_MUSIC_START_SEC,
            musicVolume: 0.9,
            originalAudioVolume: 0.08,
            timeline: EYEFUNK_V2_TIMELINE,
          }}
        />
        {STYLE_LIST.map((preset) => {
          const { totalFrames } = buildSequenceLayout(
            preset.id,
            FPS,
            DEFAULT_TIMELINE
          );
          return (
            <Composition<any, MotoEditProps>
              key={`v1-${preset.id}`}
              id={preset.compositionId}
              component={MotoEdit}
              durationInFrames={totalFrames}
              fps={FPS}
              width={WIDTH}
              height={HEIGHT}
              defaultProps={{
                styleId: preset.id,
                musicFile: DEFAULT_MUSIC_FILE,
                musicStartFromSec: DEFAULT_MUSIC_START_SEC,
                musicVolume: 0.9,
                originalAudioVolume: 0.08,
                timeline: DEFAULT_TIMELINE,
              }}
            />
          );
        })}
      </Folder>

      <Folder name="Video2-VamoNoBeco">
        <Composition<any, MotoEditProps>
          id="V2-CleanPunch-EuAdoro"
          component={MotoEdit}
          durationInFrames={
            buildSequenceLayout("clean-punch", FPS, V2_CLEANPUNCH_PARTE1)
              .totalFrames
          }
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            styleId: "clean-punch",
            musicFile: VIDEO2_MUSIC_FILE,
            musicStartFromSec: V2_PARTE1_MUSIC_START_SEC,
            musicVolume: 0.9,
            originalAudioVolume: 0.08,
            timeline: V2_CLEANPUNCH_PARTE1,
          }}
        />
        <Composition<any, MotoEditProps>
          id="V2-CleanPunch-VamoNoBeco45s"
          component={MotoEdit}
          durationInFrames={
            buildSequenceLayout("clean-punch", FPS, V2_CLEANPUNCH_PARTE2_45S)
              .totalFrames
          }
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{
            styleId: "clean-punch",
            musicFile: VIDEO2_MUSIC_FILE,
            musicStartFromSec: V2_PARTE2_MUSIC_START_SEC,
            musicVolume: 0.9,
            originalAudioVolume: 0.08,
            timeline: V2_CLEANPUNCH_PARTE2_45S,
          }}
        />
        {STYLE_LIST.map((preset) => {
          const { totalFrames } = buildSequenceLayout(
            preset.id,
            FPS,
            VIDEO2_TIMELINE
          );
          return (
            <Composition<any, MotoEditProps>
              key={`v2-${preset.id}`}
              id={`V2-${preset.compositionId}`}
              component={MotoEdit}
              durationInFrames={totalFrames}
              fps={FPS}
              width={WIDTH}
              height={HEIGHT}
              defaultProps={{
                styleId: preset.id,
                musicFile: VIDEO2_MUSIC_FILE,
                musicStartFromSec: VIDEO2_MUSIC_START_SEC,
                musicVolume: 0.9,
                originalAudioVolume: 0.08,
                timeline: VIDEO2_TIMELINE,
              }}
            />
          );
        })}
      </Folder>

      <Composition<any, MotoEditProps>
        id="Studio-Custom"
        component={MotoEdit}
        durationInFrames={buildSequenceLayout("punch-glitch", FPS).totalFrames}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        calculateMetadata={({ props }) => {
          const { totalFrames } = buildSequenceLayout(
            props.styleId,
            FPS,
            props.timeline ?? DEFAULT_TIMELINE
          );
          return { durationInFrames: totalFrames };
        }}
        defaultProps={{
          styleId: "punch-glitch",
          musicFile: DEFAULT_MUSIC_FILE,
          musicStartFromSec: DEFAULT_MUSIC_START_SEC,
          musicVolume: 0.9,
          originalAudioVolume: 0.08,
          timeline: DEFAULT_TIMELINE,
        }}
      />
    </>
  );
};
