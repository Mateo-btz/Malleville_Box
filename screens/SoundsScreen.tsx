import React from 'react';
import SampleGrid from '../components/SampleGrid';
import ScreenBackground from '../components/ScreenBackground';
import { SAMPLES } from '../constants/samples';

export default function SoundsScreen() {
  return (
    <ScreenBackground>
      <SampleGrid samples={SAMPLES} />
    </ScreenBackground>
  );
}
