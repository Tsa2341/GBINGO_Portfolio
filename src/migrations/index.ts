import * as migration_20261121_143713_initial from './20261121_143713_initial';
import * as migration_20261121_145258_media_object_key from './20261121_145258_media_object_key';

export const migrations = [
  {
    up: migration_20261121_143713_initial.up,
    down: migration_20261121_143713_initial.down,
    name: '20261121_143713_initial',
  },
  {
    up: migration_20261121_145258_media_object_key.up,
    down: migration_20261121_145258_media_object_key.down,
    name: '20261121_145258_media_object_key'
  },
];
