import type { Metadata } from 'next'

import { RoboticsCaseStudy } from '@/components/robotics-case-study'

export const metadata: Metadata = {
  title: 'Safe Physical AI Manipulation — UR5e Research Testbed | Sachin Kumar Pal',
  description:
    'UR5e simulation research in perception-guided manipulation and synthetic action-chunk execution with geometric validation, measured across 33 qualified Gazebo runs.',
  keywords: [
    'Robotics',
    'ROS 2',
    'UR5e',
    'MoveIt 2',
    'Gazebo Harmonic',
    'Robotic Manipulation',
    'RGB-D Perception',
    'Geometric Safety Validation',
    'Synthetic Action Chunks',
    'ros2_control',
    'OpenCV',
    'Mechatronics',
  ],
}

export default function Ur5eProjectPage() {
  return <RoboticsCaseStudy />
}
