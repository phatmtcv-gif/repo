import React from 'react';
import { useIntl } from 'react-intl';

import { IconEducation } from '@/assets/Icons';

import styles from './EducationSection.module.scss';

type EducationSectionProps = {
  education: {
    school: string;
    degree: string;
    years: string;
  }[];
};

const EducationSection = (props: EducationSectionProps) => {
  const { education } = props;
  const { formatMessage } = useIntl();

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
              <h4 className={styles.schoolName}>{edu.school}</h4>
              <span className={styles.degree}>{edu.degree}</span>
            </div>
            <div className={styles.years}>{edu.years}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationSection;
