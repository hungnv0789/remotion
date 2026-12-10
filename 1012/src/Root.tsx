import type { FC } from 'react';
import { Composition } from 'remotion';
import { MainVideo } from './MainVideo';
import { defaultProps, VIDEO } from './config';
export const RemotionRoot: FC = () => <Composition id="Finance1012" component={MainVideo} defaultProps={defaultProps} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} durationInFrames={defaultProps.production.durationInFrames} />;
