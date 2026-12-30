import {
  AdminQuizResult,
  Detection,
  LoginLog,
  QuizQuestion,
  TrafficFine,
  TrafficSign,
  User,
} from '../types';
import { SIGN_IMAGES } from '../utils/signImages';

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-1',
    fullName: 'Aarav Sharma',
    email: 'user@signscan.com',
    role: 'user',
    password: 'password123',
  },
  {
    id: 'usr-2',
    fullName: 'Priya Nair',
    email: 'priya.nair@example.com',
    role: 'user',
    password: 'password123',
  },
  {
    id: 'usr-3',
    fullName: 'Rohan Verma',
    email: 'rohan.verma@example.com',
    role: 'user',
    password: 'password123',
  },
  {
    id: 'adm-1',
    fullName: 'System Admin',
    email: 'admin@signscan.com',
    role: 'admin',
    password: 'admin123',
  },
];

export const INITIAL_TRAFFIC_SIGNS: TrafficSign[] = [
  {
    id: 'sign-1',
    name: 'Stop Sign',
    category: 'Regulatory',
    shape: 'Octagon',
    color: 'Red background with White text',
    meaning:
      'Drivers must come to a complete halt before the stop line and yield to all oncoming traffic and pedestrians before proceeding.',
    imageUrl: SIGN_IMAGES.stop,
  },
  {
    id: 'sign-2',
    name: 'Pedestrian Crossing',
    category: 'Warning',
    shape: 'Triangle',
    color: 'White background with Red border and Black symbol',
    meaning:
      'Indicates a zebra crossing ahead where pedestrians may cross the road. Slow down and be prepared to stop.',
    imageUrl: SIGN_IMAGES.pedestrian,
  },
  {
    id: 'sign-3',
    name: 'Restaurant',
    category: 'Informational',
    shape: 'Rectangle',
    color: 'Blue border with White background and Black symbol',
    meaning:
      'Informs motorists that dining and restaurant facilities are available ahead or nearby along the route.',
    imageUrl: SIGN_IMAGES.restaurant,
  },
  {
    id: 'sign-4',
    name: 'No Entry',
    category: 'Regulatory',
    shape: 'Circle',
    color: 'White background with Red border and diagonal bar',
    meaning:
      'Entry is strictly prohibited for all vehicles in this direction. Typically placed at one-way street exits and restricted zones.',
    imageUrl: SIGN_IMAGES.noEntry,
  },
  {
    id: 'sign-5',
    name: 'Speed Limit (50 km/h)',
    category: 'Regulatory',
    shape: 'Circle',
    color: 'White background with Red border and Black numerals',
    meaning:
      'Maximum permissible driving speed is 50 km/h. Exceeding this speed may result in a challan under the Motor Vehicles Act.',
    imageUrl: SIGN_IMAGES.speedLimit,
  },
  {
    id: 'sign-6',
    name: 'Turn Left Ahead',
    category: 'Warning',
    shape: 'Triangle',
    color: 'White background with Red border and Black arrow',
    meaning:
      'Warns drivers of a sharp left curve ahead. Reduce speed, stay in your lane, and avoid overtaking.',
    imageUrl: SIGN_IMAGES.turnLeft,
  },
  {
    id: 'sign-7',
    name: 'Hospital',
    category: 'Informational',
    shape: 'Rectangle',
    color: 'Blue border with White background and Red cross',
    meaning:
      'Indicates a hospital or medical emergency facility nearby. Avoid honking and drive carefully around the area.',
    imageUrl: SIGN_IMAGES.hospital,
  },
  {
    id: 'sign-8',
    name: 'Give Way',
    category: 'Regulatory',
    shape: 'Inverted Triangle',
    color: 'White background with Red border',
    meaning:
      'Directs drivers to yield the right of way to traffic on the major road ahead before merging or crossing.',
    imageUrl: SIGN_IMAGES.giveWay,
  },
  {
    id: 'sign-9',
    name: 'No Parking',
    category: 'Regulatory',
    shape: 'Circle',
    color: 'Blue background with Red border and slash',
    meaning:
      'Parking vehicles is not permitted in this zone. Vehicles parked here may be towed or fined by traffic police.',
    imageUrl: SIGN_IMAGES.noParking,
  },
  {
    id: 'sign-10',
    name: 'School Ahead',
    category: 'Warning',
    shape: 'Triangle',
    color: 'White background with Red border and Black symbol',
    meaning:
      'A school zone is located ahead. Slow down, remain alert for children crossing the road, and avoid honking.',
    imageUrl: SIGN_IMAGES.schoolAhead,
  },
  {
    id: 'sign-11',
    name: 'Petrol Pump',
    category: 'Informational',
    shape: 'Rectangle',
    color: 'Blue border with White background and Black icon',
    meaning:
      'Indicates a fuel station ahead where motorists can refuel their vehicles.',
    imageUrl: SIGN_IMAGES.petrolPump,
  },
  {
    id: 'sign-12',
    name: 'U-Turn Prohibited',
    category: 'Regulatory',
    shape: 'Circle',
    color: 'White background with Red border and diagonal bar',
    meaning:
      'Making a U-turn is strictly prohibited at this intersection or stretch of road to prevent congestion and collisions.',
    imageUrl: SIGN_IMAGES.uTurnProhibited,
  },
];

export const INITIAL_DETECTIONS: Detection[] = [
  {
    id: 'det-1',
    signName: 'Stop Sign',
    category: 'Regulatory',
    confidence: 96,
    meaning:
      'Drivers must come to a complete halt before the stop line and yield to all oncoming traffic and pedestrians.',
    date: '2026-12-27',
    time: '09:42',
    userEmail: 'user@signscan.com',
    imageUrl: SIGN_IMAGES.stop,
  },
  {
    id: 'det-2',
    signName: 'Pedestrian Crossing',
    category: 'Warning',
    confidence: 89,
    meaning:
      'Indicates a zebra crossing ahead where pedestrians may cross the road. Slow down and stay alert.',
    date: '2026-12-26',
    time: '14:15',
    userEmail: 'user@signscan.com',
    imageUrl: SIGN_IMAGES.pedestrian,
  },
  {
    id: 'det-3',
    signName: 'Hospital',
    category: 'Informational',
    confidence: 92,
    meaning:
      'Indicates a hospital or medical emergency facility nearby. Avoid unnecessary honking.',
    date: '2026-12-25',
    time: '11:08',
    userEmail: 'priya.nair@example.com',
    imageUrl: SIGN_IMAGES.hospital,
  },
  {
    id: 'det-4',
    signName: 'Speed Limit (50 km/h)',
    category: 'Regulatory',
    confidence: 94,
    meaning:
      'Maximum permissible driving speed is 50 km/h on this road segment.',
    date: '2026-12-24',
    time: '17:30',
    userEmail: 'rohan.verma@example.com',
    imageUrl: SIGN_IMAGES.speedLimit,
  },
  {
    id: 'det-5',
    signName: 'School Ahead',
    category: 'Warning',
    confidence: 85,
    meaning:
      'A school zone is ahead. Reduce speed and watch carefully for crossing children.',
    date: '2026-12-22',
    time: '08:20',
    userEmail: 'user@signscan.com',
    imageUrl: SIGN_IMAGES.schoolAhead,
  },
];

export const INITIAL_FINES: TrafficFine[] = [
  {
    id: 'fine-1',
    violationName: 'Drunk Driving',
    description:
      'Driving a motor vehicle under the influence of alcohol or intoxicating drugs exceeding permissible blood alcohol limits.',
    amount: 10000,
    legalReference: 'Motor Vehicles Act, Section 185',
    penalty: 'Imprisonment up to 6 months for first offence; ₹15,000 and/or 2 years jail for repeat offence.',
  },
  {
    id: 'fine-2',
    violationName: 'Driving Without Helmet',
    description:
      'Riding a two-wheeler on a public road without wearing a BIS-certified protective helmet.',
    amount: 1000,
    legalReference: 'Motor Vehicles Act, Section 194D',
    penalty: 'Disqualification of driving licence for 3 months.',
  },
  {
    id: 'fine-3',
    violationName: 'Driving Without Seatbelt',
    description:
      'Operating or travelling in the front seat of a four-wheeler without fastening the safety seatbelt.',
    amount: 1000,
    legalReference: 'Motor Vehicles Act, Section 194B',
    penalty: 'Mandatory fine issued on the spot or via e-challan.',
  },
  {
    id: 'fine-4',
    violationName: 'Over-Speeding (LMV)',
    description:
      'Driving a light motor vehicle beyond the posted speed limit for the road.',
    amount: 2000,
    legalReference: 'Motor Vehicles Act, Section 183',
    penalty: 'Licence suspension for repeat offences.',
  },
  {
    id: 'fine-5',
    violationName: 'Jumping a Red Light',
    description:
      'Failing to stop at a red traffic signal or violating mandatory stop lines at intersections.',
    amount: 1000,
    legalReference: 'Motor Vehicles Act, Section 184',
    penalty: 'Up to ₹5,000 and/or licence seizure for dangerous driving.',
  },
  {
    id: 'fine-6',
    violationName: 'Driving Without Valid Licence',
    description:
      'Driving any motor vehicle without holding an effective driving licence for that class of vehicle.',
    amount: 5000,
    legalReference: 'Motor Vehicles Act, Section 181',
    penalty: 'Vehicle may be impounded until valid documents are produced.',
  },
  {
    id: 'fine-7',
    violationName: 'Driving Without Insurance',
    description:
      'Operating a vehicle on public roads without active third-party motor insurance coverage.',
    amount: 2000,
    legalReference: 'Motor Vehicles Act, Section 196',
    penalty: '₹4,000 fine and/or up to 3 months imprisonment for repeat offence.',
  },
  {
    id: 'fine-8',
    violationName: 'Using Mobile Phone While Driving',
    description:
      'Holding or using a handheld mobile phone for calls, texting, or browsing while operating a moving vehicle.',
    amount: 5000,
    legalReference: 'Motor Vehicles Act, Section 184',
    penalty: 'Imprisonment of 6 months to 1 year or licence suspension.',
  },
  {
    id: 'fine-9',
    violationName: 'Triple Riding on Two-Wheeler',
    description:
      'Carrying more than one pillion passenger on a motorcycle or scooter.',
    amount: 1000,
    legalReference: 'Motor Vehicles Act, Section 194C',
    penalty: '3-month disqualification of driving licence.',
  },
  {
    id: 'fine-10',
    violationName: 'Not Giving Way to Emergency Vehicles',
    description:
      'Blocking or failing to clear the lane for ambulances, fire engines, or other emergency response vehicles.',
    amount: 10000,
    legalReference: 'Motor Vehicles Act, Section 194E',
    penalty: 'Up to 6 months imprisonment in addition to monetary penalty.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    question: 'What does a red octagonal sign indicate?',
    options: ['Slow Down', 'Stop', 'Give Way', 'No Entry'],
    correctIndex: 1,
    explanation: 'A red octagon universally means STOP. You must bring your vehicle to a complete halt before the stop line.',
  },
  {
    id: 'q-2',
    question: 'Which shape is generally used for Warning (Cautionary) traffic signs in India?',
    options: ['Octagon', 'Circle', 'Equilateral Triangle', 'Rectangle'],
    correctIndex: 2,
    explanation: 'Warning or cautionary signs in India are equilateral triangles with a red border and white background.',
  },
  {
    id: 'q-3',
    question: 'What color background do Informational traffic signs typically have?',
    options: ['Blue', 'Red', 'Yellow', 'Orange'],
    correctIndex: 0,
    explanation: 'Informational signs use blue backgrounds or borders to indicate facilities such as hospitals, petrol pumps, and restaurants.',
  },
  {
    id: 'q-4',
    question: 'What does an inverted red-bordered triangle sign mean?',
    options: ['No Parking', 'School Ahead', 'Give Way', 'One Way'],
    correctIndex: 2,
    explanation: 'An inverted triangle is the Give Way sign, instructing you to yield to traffic on the priority road.',
  },
  {
    id: 'q-5',
    question: 'Under the Indian Motor Vehicles Act, which section covers drunk driving penalties?',
    options: ['Section 181', 'Section 185', 'Section 194D', 'Section 196'],
    correctIndex: 1,
    explanation: 'Section 185 of the Motor Vehicles Act governs driving by a drunken person or a person under the influence of drugs.',
  },
  {
    id: 'q-6',
    question: 'What must you do when approaching a Pedestrian Crossing sign?',
    options: [
      'Honk continuously and accelerate',
      'Slow down and be ready to stop for pedestrians',
      'Stop only at night',
      'Switch on hazard lights and overtake',
    ],
    correctIndex: 1,
    explanation: 'Drivers should always slow down near zebra crossings and yield to pedestrians crossing the road.',
  },
  {
    id: 'q-7',
    question: 'A blue circular sign with a red border and a single diagonal slash over the letter "P" means:',
    options: ['Parking Allowed', 'No Stopping or Standing', 'No Parking', 'Paid Parking Only'],
    correctIndex: 2,
    explanation: 'A single red slash over "P" means No Parking. Two crossed slashes indicate No Stopping/No Standing.',
  },
  {
    id: 'q-8',
    question: 'Regulatory (Mandatory) signs in India are most commonly shaped as:',
    options: ['Circles', 'Diamonds', 'Rectangles', 'Pentagons'],
    correctIndex: 0,
    explanation: 'Most regulatory/mandatory signs are circular (with Stop as an octagon and Give Way as an inverted triangle).',
  },
  {
    id: 'q-9',
    question: 'What should drivers do upon seeing a Hospital informational sign?',
    options: [
      'Increase speed to clear the road',
      'Avoid honking and drive carefully',
      'Park in front of the entrance',
      'Turn off headlights at night',
    ],
    correctIndex: 1,
    explanation: 'Hospitals are silence zones; avoid unnecessary honking and drive cautiously.',
  },
  {
    id: 'q-10',
    question: 'What is the penalty for failing to give way to an emergency vehicle like an ambulance?',
    options: ['₹500', '₹2,000', '₹5,000', '₹10,000'],
    correctIndex: 3,
    explanation: 'Section 194E prescribes a fine of ₹10,000 and/or imprisonment up to 6 months for obstructing emergency vehicles.',
  },
  {
    id: 'q-11',
    question: 'A circular white sign with a red border showing "50" indicates:',
    options: [
      'Minimum speed 50 km/h',
      'Maximum speed limit 50 km/h',
      'Distance to next town is 50 km',
      'Highway number 50',
    ],
    correctIndex: 1,
    explanation: 'Red-bordered circular number signs enforce the maximum allowable speed limit in km/h.',
  },
  {
    id: 'q-12',
    question: 'What does a U-Turn Prohibited sign forbid?',
    options: [
      'Overtaking on the left',
      'Turning around 180 degrees to go back',
      'Parking on the right side',
      'Changing lanes at signals',
    ],
    correctIndex: 1,
    explanation: 'It prohibits making a 180-degree U-turn to reverse direction on that stretch or intersection.',
  },
];

export const INITIAL_LOGIN_LOGS: LoginLog[] = [
  {
    id: 'log-1',
    email: 'admin@signscan.com',
    timestamp: '2026-12-28 16:45',
    role: 'admin',
  },
  {
    id: 'log-2',
    email: 'user@signscan.com',
    timestamp: '2026-12-28 15:12',
    role: 'user',
  },
  {
    id: 'log-3',
    email: 'priya.nair@example.com',
    timestamp: '2026-12-27 19:05',
    role: 'user',
  },
  {
    id: 'log-4',
    email: 'rohan.verma@example.com',
    timestamp: '2026-12-26 10:33',
    role: 'user',
  },
  {
    id: 'log-5',
    email: 'admin@signscan.com',
    timestamp: '2026-12-25 09:00',
    role: 'admin',
  },
];

export const INITIAL_ADMIN_QUIZ_RESULTS: AdminQuizResult[] = [
  {
    id: 'qr-1',
    email: 'user@signscan.com',
    date: '2026-12-27 18:20',
    score: 10,
    total: 12,
  },
  {
    id: 'qr-2',
    email: 'priya.nair@example.com',
    date: '2026-12-26 12:15',
    score: 11,
    total: 12,
  },
  {
    id: 'qr-3',
    email: 'rohan.verma@example.com',
    date: '2026-12-24 20:05',
    score: 8,
    total: 12,
  },
];
