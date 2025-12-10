import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  description: JSX.Element;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'AI-Native Learning',
    description: (
      <>
        Interactive content powered by conversational AI. Get personalized help
        as you learn Physical AI and robotics concepts.
      </>
    ),
  },
  {
    title: 'Simulation-First Approach',
    description: (
      <>
        Master robotics concepts in safe virtual environments using Gazebo and
        NVIDIA Isaac Sim before deploying to real hardware.
      </>
    ),
  },
  {
    title: 'Free & Open Access',
    description: (
      <>
        Completely free educational content accessible to everyone. Open source
        code under MIT license, content under CC-BY-NC.
      </>
    ),
  },
  {
    title: '4 Comprehensive Modules',
    description: (
      <>
        From Physical AI fundamentals to hardware deployment on NVIDIA Jetson.
        Structured learning path with hands-on projects.
      </>
    ),
  },
];

function Feature({title, description}: FeatureItem) {
  return (
    <div className={clsx('col col--3')}>
      <div className="text--center padding-horiz--md">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): JSX.Element {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
