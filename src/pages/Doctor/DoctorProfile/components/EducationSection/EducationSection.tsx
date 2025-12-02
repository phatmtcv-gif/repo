import React from 'react';
import { useIntl } from 'react-intl';

import { IconEducation } from '@/assets/Icons';
import type { IProfileEducation } from '@/types/user';

import styles from './EducationSection.module.scss';

type EducationSectionProps = {
  education?: IProfileEducation[];
};

const EducationSection = ({ education = [] }: EducationSectionProps) => {
  const { formatMessage } = useIntl();

  if (!education.length) return null;

  return (
    <div className={styles.educationSection}>
      <h3 className={styles.sectionTitle}>
        <IconEducation />
        {formatMessage({ id: 'doctor_education' })}
      </h3>
      <div className={styles.timeline}>
        {education.map((edu, index) => (
          <div key={index} className={styles.timelineItem}>
            <div className={styles.timelineDot}>
              <IconEducation type='outlined' />
            </div>
            <div className={styles.timelineContent}>
              <h4 className={styles.schoolName}>{edu.title}</h4>
              {edu.description && <span className={styles.degree}>{edu.description}</span>}
            </div>
            <div className={styles.years}>{edu.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationSection;
