import React from 'react';
import SampleGrid from '../components/SampleGrid';
import { SAMPLES } from '../constants/samples';

export default function SoundsScreen() {
  return <SampleGrid samples={SAMPLES} />;
}
