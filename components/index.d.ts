import { ReactNode } from 'react';
import { LottieComponentProps } from 'lottie-react';

type LottieProps = Partial<Omit<LottieComponentProps, 'animationData' | 'ref'>> & {
  src?: string;
  animationData?: unknown;
  children?: ReactNode;
};

export declare function Lottie_v1(props: LottieProps): ReactNode;
