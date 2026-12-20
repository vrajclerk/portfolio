import * as migration_20261019_202934_initial from './20261019_202934_initial';
import * as migration_20261031_233000_add_hidden_fields from './20261031_233000_add_hidden_fields';
import * as migration_20261105_005500_create_inquiries_table from './20261105_005500_create_inquiries_table';
import * as migration_20261115_120000_add_buffer_sync_fields from './20261115_120000_add_buffer_sync_fields';
import * as migration_20261220_001000_add_media_cloud_storage_fields from './20261220_001000_add_media_cloud_storage_fields';
import * as migration_20261220_010000_enhance_cms_and_portfolio_modules from './20261220_010000_enhance_cms_and_portfolio_modules';

export const migrations = [
  {
    up: migration_20261019_202934_initial.up,
    down: migration_20261019_202934_initial.down,
    name: '20261019_202934_initial'
  },
  {
    up: migration_20261031_233000_add_hidden_fields.up,
    down: migration_20261031_233000_add_hidden_fields.down,
    name: '20261031_233000_add_hidden_fields'
  },
  {
    up: migration_20261105_005500_create_inquiries_table.up,
    down: migration_20261105_005500_create_inquiries_table.down,
    name: '20261105_005500_create_inquiries_table'
  },
  {
    up: migration_20261115_120000_add_buffer_sync_fields.up,
    down: migration_20261115_120000_add_buffer_sync_fields.down,
    name: '20261115_120000_add_buffer_sync_fields'
  },
  {
    up: migration_20261220_001000_add_media_cloud_storage_fields.up,
    down: migration_20261220_001000_add_media_cloud_storage_fields.down,
    name: '20261220_001000_add_media_cloud_storage_fields'
  },
  {
    up: migration_20261220_010000_enhance_cms_and_portfolio_modules.up,
    down: migration_20261220_010000_enhance_cms_and_portfolio_modules.down,
    name: '20261220_010000_enhance_cms_and_portfolio_modules'
  },
];

