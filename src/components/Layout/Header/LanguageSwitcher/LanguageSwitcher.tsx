import { Select } from 'antd';
import type { SelectProps } from 'antd';
import React, { useContext } from 'react';

import { LANGUAGES } from '@/i18n';
import { I18nContext } from '@/i18n/I18nProvider';
import { LANG_CODES } from '@/utils';

import { GlobalOutlined } from '@ant-design/icons';

const LanguageSwitcher: React.FC = () => {
  const { setLang, lang } = useContext(I18nContext);

  const handleChange = (value: keyof typeof LANG_CODES) => {
    setLang(value);
  };

  const options: SelectProps['options'] = LANGUAGES.map((item) => {
    return {
      value: item.code,
      label: item.label
    };
  });

  return (
    <Select
      style={{ width: 120 }}
      onChange={handleChange}
      options={options}
      suffixIcon={<GlobalOutlined />}
      value={lang}
    />
  );
};

export default LanguageSwitcher;
