const { join } = require('path');

function getRspackAliases(dirname) {
  return {
    src: join(dirname, '../../libs/shared/ui/src'),
    '@platform/shared-types': join(
      dirname,
      '../../libs/shared/types/src/index.ts'
    ),
    '@platform/ui': join(dirname, '../../libs/shared/ui/src/index.ts'),
    '@platform/ui/styles/global.css': join(
      dirname,
      '../../libs/shared/ui/src/lib/styles/global.css'
    ),
  };
}

module.exports = {
  getRspackAliases,
}; 