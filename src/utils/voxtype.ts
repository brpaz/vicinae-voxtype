import { runCommand } from '@brpaz/vicinae-utils';
import type { VoxtypeStatus } from '../types';

const runVoxtype = (args: string[]) => runCommand('voxtype', args);

export async function getStatus(): Promise<VoxtypeStatus> {
  const raw = await runVoxtype(['status', '--format', 'json', '--extended']);
  return JSON.parse(raw);
}

export async function startRecording(): Promise<void> {
  await runVoxtype(['record', 'start']);
}

export async function stopRecording(): Promise<void> {
  await runVoxtype(['record', 'stop']);
}

export async function toggleRecording(): Promise<void> {
  await runVoxtype(['record', 'toggle']);
}

export async function cancelRecording(): Promise<void> {
  await runVoxtype(['record', 'cancel']);
}

export async function checkForUpdate(): Promise<string> {
  return runVoxtype(['check-update']);
}
