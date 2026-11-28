import {
  AudioLines,
  BrainCircuit,
  Layers,
  LayoutGrid,
  Search,
  Server,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react';

/** Maps the icon keys used in the data files to real icon components. */
const ICONS = {
  audio: AudioLines,
  brain: BrainCircuit,
  layers: Layers,
  layout: LayoutGrid,
  search: Search,
  server: Server,
  sparkles: Sparkles,
  terminal: Terminal,
  workflow: Workflow,
};

export default function Icon({ name, size = 16, ...rest }) {
  const Cmp = ICONS[name] ?? Sparkles;
  return <Cmp size={size} strokeWidth={1.6} aria-hidden="true" {...rest} />;
}
