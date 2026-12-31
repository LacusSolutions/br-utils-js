import { makeRollupConfig } from '../../build/rollup/config.mjs';
import packageMeta from './package.json' with { type: 'json' };

export default makeRollupConfig({
  bannerTitle: 'Lacus Solutions :: br-utils-commons',
  creationYear: 2026,
  umdGlobalName: 'brUtilsCommons',
  umdDistFileName: 'commons',
  packageMeta,
});
