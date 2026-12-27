import type {
  EnvironmentChanges,
  MockEnvOptions,
} from 'mock-process-env/types'

const changes: EnvironmentChanges = {
  NODE_ENV: 'test',
  OPTIONAL_VALUE: undefined,
}

const options: MockEnvOptions = {
  clear: false,
  restore: false,
}

void changes
void options
