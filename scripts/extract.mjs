import { exec } from 'child_process';

import chalk from 'chalk';


function execI18n() {
  const LANGUAGES = [
    { name: 'English', code: 'en' },
    { name: 'VietNam', code: 'vi' },
  ];
  try {
    LANGUAGES.forEach(({ code }) => {
      exec(
        `cross-env NODE_ENV=i18n formatjs extract "src/**/*.{ts,tsx}" --ignore="**/*.test.*" --out-file src/i18n/lang/${code}.json --flatten --id-interpolation-pattern "[sha512:contenthash:base64:6]" --format simple`
      );
    });
     
    console.log(chalk.green(`i18n: extract locales data was successfully`));
  } catch (error) {
    console.error(error);
  }
}

execI18n();