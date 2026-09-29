/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LabMember {
  id: string;
  name: string;
  degreeTitle: string;
  role: string;
  category: 'pi' | 'staff' | 'phd' | 'msc' | 'bsc';
  tierLabel: string;
  department: string;
  office: string;
  phone?: string;
  email?: string;
  photo: string;
  initials: string;
  focus: string;
  bio: string;
}

export interface CoSupervisedStudent {
  id: string;
  name: string;
  degree: string;
  coAdvisor: string;
  institution: string;
  department: string;
}

export interface PastStudent {
  name: string;
  degree: string;
  year?: string;
  roleType: 'phd' | 'postdoc' | 'msc' | 'bsc';
}

export interface LabPhoto {
  url: string;
  caption: string;
  year?: string;
}

/**
 * Principal Investigator
 */
export const PRINCIPAL_INVESTIGATOR: LabMember = {
  id: 'pi-yaniv-zigel',
  name: 'Prof. Yaniv Zigel',
  degreeTitle: 'Ph.D.',
  role: 'Head of The Biomedical Signal Processing Research LAB',
  category: 'pi',
  tierLabel: 'Principal Investigator & Lab Director',
  department: 'Department of Biomedical Engineering, Ben-Gurion University of the Negev',
  office: 'Building 64, Room 104',
  phone: '08-6428372',
  email: 'yaniv@bgu.ac.il',
  photo: 'https://bsplab.weebly.com/uploads/1/4/1/1/141107438/published/8251365_2.jpg',
  initials: 'YZ',
  focus: 'Biomedical Signal Processing, Acoustic Biosignals, Sleep Apnea (OSA) Diagnosis, Cardiac Electrophysiology (ECG), Fall Detection & Speech Analysis',
  bio: 'Associate Professor and Head of the Biomedical Signal Processing Research Laboratory (BSPLab) at Ben-Gurion University of the Negev. Directs cutting-edge clinical signal processing and pattern recognition systems developed in partnership with Soroka University Medical Center, Tel Aviv University, and medical industry leaders.',
};

/**
 * Laboratory Staff & Research Engineers
 */
export const LAB_STAFF: LabMember[] = [];

/**
 * Ph.D. Doctoral Researchers
 */
export const PHD_STUDENTS: LabMember[] = [
  {
    id: 'phd-nir-iakoby',
    name: 'Nir Iakoby',
    degreeTitle: 'Ph.D. Student',
    role: 'Ph.D. Researcher, Biomedical Engineering',
    category: 'phd',
    tierLabel: 'Doctoral Student (Ph.D.)',
    department: 'Department of Biomedical Engineering, BGU',
    office: 'Building 64, Room 103',
    phone: '08-6428374',
    email: 'iakoby@post.bgu.ac.il',
    photo: 'https://bsplab.weebly.com/uploads/1/4/1/1/141107438/published/1356131473_2.jpg?1730368101',
    initials: 'NI',
    focus: 'Biomedical Signal Processing, Acoustic Biosignals, Cough & Respiratory Audio AI Diagnostics',
    bio: 'Doctoral researcher in biomedical engineering developing advanced acoustic and respiratory signal processing algorithms for clinical diagnostics, cough classification, and real-time healthcare monitoring.',
  },
];

/**
 * M.Sc. Graduate Researchers
 */
export const MSC_STUDENTS: LabMember[] = [
  {
    id: 'msc-tal-hefer-malichi',
    name: 'Tal Hefer Malichi',
    degreeTitle: 'M.Sc. Student',
    role: 'M.Sc. Student, Biomedical Engineering',
    category: 'msc',
    tierLabel: 'Graduate Student (M.Sc.)',
    department: 'Department of Biomedical Engineering, BGU',
    office: 'Building 64',
    photo: '/images/people/tal-hefer-malichi.jpg',
    initials: 'TH',
    focus: 'EEG Interictal Epileptiform Discharge (IED) Detection, Critical Brain Dynamics & Neuronal Avalanches',
    bio: 'I am an M.Sc. student co-supervised by Prof. Yaniv Zigel and Prof. Oren Shriki, in collaboration with Ichilov Hospital. My research centers on identifying interictal epileptiform discharges (IEDs) in scalp EEG signals. To address inter-subject variability, we integrate personalized clinician-seeded template matching with measures of critical brain dynamics (neuronal avalanches), aiming to provide an interpretable, high-precision decision-support tool for clinical epilepsy management.',
  },
  {
    id: 'msc-eden-koresh',
    name: 'Eden Koresh',
    degreeTitle: 'M.Sc. Student',
    role: 'M.Sc. Student, Biomedical Engineering',
    category: 'msc',
    tierLabel: 'Graduate Student (M.Sc.)',
    department: 'Department of Biomedical Engineering, BGU',
    office: 'Building 64, Room 101',
    email: 'edenkor@post.bgu.ac.il',
    photo: 'https://bsplab.weebly.com/uploads/1/4/1/1/141107438/published/thumbnail-labpic-eden-koresh.jpg?1730368352',
    initials: 'EK',
    focus: 'Medical Computer Vision, Breast Cancer Detection & Deep Learning Models',
    bio: 'Working on deep convolutional and transformer-based neural network architectures for digital breast tomosynthesis (DBT) lesion classification.',
  },
];

/**
 * B.Sc. Researchers & Laboratory Assistants
 */
export const BSC_STUDENTS: LabMember[] = [
  {
    id: 'bsc-roman-reitman',
    name: 'Roman Reitman',
    degreeTitle: 'B.Sc. Student',
    role: 'B.Sc. Student & Research Assistant',
    category: 'bsc',
    tierLabel: 'Research Assistant (B.Sc.)',
    department: 'Department of Biomedical Engineering, BGU',
    office: 'Building 64, Room 103',
    photo: '/images/people/roman-reitman.png',
    initials: 'RR',
    focus: 'Biomedical Signal Processing & Research Engineering',
    bio: 'B.Sc. student and research assistant at the Biomedical Signal Processing Research Lab (BSPLab), supporting computational pipelines, signal processing development, and laboratory research engineering.',
  },
];

/**
 * Co-Supervised Graduate Students from Partner Laboratories
 */
export const CO_SUPERVISED_STUDENTS: CoSupervisedStudent[] = [
  {
    id: 'co-noam-shabtay',
    name: 'Noam Shabtay',
    degree: 'Ph.D.',
    coAdvisor: 'Dr. Boaz Rafaely',
    institution: 'Ben-Gurion University of the Negev',
    department: 'Electrical and Computer Engineering Dept.',
  },
  {
    id: 'co-itai-peer',
    name: 'Itai Peer',
    degree: 'M.Sc.',
    coAdvisor: 'Dr. Boaz Rafaely',
    institution: 'Ben-Gurion University of the Negev',
    department: 'Electrical and Computer Engineering Dept.',
  },
  {
    id: 'co-dima-litvak',
    name: 'Dima Litvak',
    degree: 'M.Sc.',
    coAdvisor: 'Dr. Israel Gannot',
    institution: 'Tel Aviv University',
    department: 'Biomedical Engineering Dept.',
  },
  {
    id: 'co-gil-dobri',
    name: 'Gil Dobri',
    degree: 'M.Sc.',
    coAdvisor: 'Prof. Yaniv Zigel',
    institution: 'The Open University of Israel',
    department: 'Computer Science / Engineering',
  },
  {
    id: 'co-johnny-mcnulty',
    name: 'Johnny McNulty',
    degree: 'M.Sc.',
    coAdvisor: 'Prof. Yaniv Zigel',
    institution: 'Trinity College Dublin',
    department: 'School of Engineering, Ireland',
  },
];

/**
 * Past Students & Alumni Network
 */
export const PAST_STUDENTS_PHD: PastStudent[] = [
  { name: 'Marina Eni', degree: 'Ph.D.', year: '2024', roleType: 'phd' },
  { name: 'Eliran Dafna', degree: 'Ph.D.', year: '2017', roleType: 'phd' },
  { name: 'Noam Shabtai', degree: 'Ph.D.', year: '2016', roleType: 'phd' },
];

export const PAST_STUDENTS_POSTDOC_PHD = PAST_STUDENTS_PHD;

export const PAST_STUDENTS_MSC: PastStudent[] = [
  { name: 'Yarden Einy', degree: 'M.Sc.', year: '2025', roleType: 'msc' },
  { name: 'Sol Amara', degree: 'M.Sc.', year: '2025', roleType: 'msc' },
  { name: 'Naomi Mizrahi', degree: 'M.Sc.', year: '2024', roleType: 'msc' },
  { name: 'Idan Kasis', degree: 'M.Sc.', year: '2024', roleType: 'msc' },
  { name: 'Nir Iakoby', degree: 'M.Sc.', year: '2023', roleType: 'msc' },
  { name: 'Valeria Mordoh', degree: 'M.Sc.', year: '2021', roleType: 'msc' },
  { name: 'Mor Yemini', degree: 'M.Sc.', year: '2019', roleType: 'msc' },
  { name: 'Rubi Simply', degree: 'M.Sc.', year: '2018', roleType: 'msc' },
  { name: 'Matan Halevi', degree: 'M.Sc.', year: '2017', roleType: 'msc' },
  { name: 'Adam Kelder', degree: 'M.Sc.', year: '2016', roleType: 'msc' },
  { name: 'Dvir Ben Or', degree: 'M.Sc.', year: '2016', roleType: 'msc' },
  { name: 'Maya Kriboy', degree: 'M.Sc.', year: '2014', roleType: 'msc' },
  { name: 'Tal Rosenwein', degree: 'M.Sc.', year: '2014', roleType: 'msc' },
  { name: 'Or Perlman', degree: 'M.Sc.', year: '2013', roleType: 'msc' },
  { name: 'Oren Elisha', degree: 'M.Sc.', year: '2012', roleType: 'msc' },
  { name: 'Nir Ben-Israel', degree: 'M.Sc.', year: '2010', roleType: 'msc' },
  { name: 'Roy Porat', degree: 'M.Sc.', year: '2010', roleType: 'msc' },
  { name: 'Dan Lange', degree: 'M.Sc.', year: '2010', roleType: 'msc' },
  { name: 'Noam Weissman', degree: 'M.Sc.', year: '2009', roleType: 'msc' },
  { name: 'Jenny Goldshtein', degree: 'M.Sc.', year: '2009', roleType: 'msc' },
];

export const PAST_STUDENTS_BSC: PastStudent[] = [
  { name: 'Tamar Michelsen', degree: 'B.Sc.', year: '2026', roleType: 'bsc' },
  { name: 'Avital Drabkin', degree: 'B.Sc.', year: '2024', roleType: 'bsc' },
  { name: 'Noga Hoffmann', degree: 'B.Sc.', year: '2024', roleType: 'bsc' },
  { name: 'Itai Coiat', degree: 'B.Sc.', year: '2024', roleType: 'bsc' },
  { name: 'Ophir Ana Oren', degree: 'B.Sc.', year: '2024', roleType: 'bsc' },
  { name: 'Michael Plotnik', degree: 'B.Sc.', year: '2023', roleType: 'bsc' },
  { name: 'Tal Kravarusic', degree: 'B.Sc.', year: '2023', roleType: 'bsc' },
  { name: 'Nadav Amitai', degree: 'B.Sc.', year: '2023', roleType: 'bsc' },
  { name: 'Neta Tsur', degree: 'B.Sc.', year: '2022', roleType: 'bsc' },
  { name: 'Maor Grab', degree: 'B.Sc.', year: '2021', roleType: 'bsc' },
  { name: 'Vladi Cogan', degree: 'B.Sc.', year: '2020', roleType: 'bsc' },
  { name: 'Niv Bar-on', degree: 'B.Sc.', year: '2020', roleType: 'bsc' },
  { name: 'Yonathan Meir', degree: 'B.Sc.', year: '2019', roleType: 'bsc' },
  { name: 'Ori Carmi', degree: 'B.Sc.', year: '2019', roleType: 'bsc' },
  { name: 'Oron Bar', degree: 'B.Sc.', year: '2019', roleType: 'bsc' },
  { name: 'Karin Schur', degree: 'B.Sc.', year: '2018', roleType: 'bsc' },
  { name: 'Danit Itzkovitz', degree: 'B.Sc.', year: '2017', roleType: 'bsc' },
  { name: 'Tal Weissler', degree: 'B.Sc.', year: '2017', roleType: 'bsc' },
  { name: 'Yaniv Tocker', degree: 'B.Sc.', year: '2013', roleType: 'bsc' },
  { name: 'Ahmad Erew', degree: 'B.Sc.', year: '2011', roleType: 'bsc' },
  { name: 'Marwan Abu Leil', degree: 'B.Sc.', year: '2011', roleType: 'bsc' },
  { name: 'Sara Seidel', degree: 'B.Sc.', roleType: 'bsc' },
  { name: 'Mirit Levy', degree: 'B.Sc.', roleType: 'bsc' },
  { name: 'Dana Weiss', degree: 'B.Sc.', roleType: 'bsc' },
  { name: 'Elinor Tzvi', degree: 'B.Sc.', roleType: 'bsc' },
  { name: 'Haim Cohen', degree: 'B.Sc.', roleType: 'bsc' },
  { name: 'Hila Beharav', degree: 'B.Sc.', roleType: 'bsc' },
  { name: 'Nadav Yaniv', degree: 'B.Sc.', roleType: 'bsc' },
  { name: 'Vadim Zviling', degree: 'B.Sc.', roleType: 'bsc' },
  { name: 'Ofer Gil', degree: 'B.Sc.', roleType: 'bsc' },
  { name: 'Hagar Shushan', degree: 'B.Sc.', roleType: 'bsc' },
  { name: 'Hen Barades', degree: 'B.Sc.', roleType: 'bsc' },
];

/**
 * Lab Gallery Photos from https://bsplab.weebly.com/gallery.html
 */
export const LAB_PHOTOS: LabPhoto[] = [
  {
    url: 'https://bsplab.weebly.com/uploads/5/4/8/6/54864235/editor/lab-pic_1.jpg?1514892757',
    caption: 'The Biomedical Signal Processing Research Lab Team',
    year: 'BSPLab Group',
  },
  {
    url: 'https://bsplab.weebly.com/uploads/1/4/1/1/141107438/whatsapp-image-2024-01-31-at-11-01-53-051bc1c8.jpg',
    caption: 'Lab Research Gathering & Discussion',
    year: '2024',
  },
  {
    url: 'https://bsplab.weebly.com/uploads/1/4/1/1/141107438/whatsapp-image-2024-01-31-at-11-09-00-1895c664.jpg',
    caption: 'BSPLab Team Lunch & Social Gathering',
    year: '2024',
  },
  {
    url: 'https://bsplab.weebly.com/uploads/5/4/8/6/54864235/editor/dsc03846_2.jpeg?1514893366',
    caption: 'International Biomedical Presentation & Workshop',
    year: 'Conference',
  },
  {
    url: 'https://bsplab.weebly.com/uploads/5/4/8/6/54864235/published/img-20160224-144046_2.jpeg?1514893662',
    caption: 'Laboratory Research Seminar & Discussion',
    year: 'Lab Seminar',
  },
  {
    url: 'https://bsplab.weebly.com/uploads/5/4/8/6/54864235/editor/embc2014_2.jpeg?1514893403',
    caption: 'BSPLab Delegation at IEEE EMBC Conference',
    year: 'EMBC',
  },
  {
    url: 'https://bsplab.weebly.com/uploads/5/4/8/6/54864235/published/whatsapp-image-2018-01-02-at-1-00-24-pm.jpeg?1514893902',
    caption: 'Lab Members Collaboration & Milestone',
    year: 'Lab Milestone',
  },
  {
    url: 'https://bsplab.weebly.com/uploads/5/4/8/6/54864235/whatsapp-image-2018-01-02-at-1-43-19-pm_orig.jpeg',
    caption: 'Laboratory Celebration & Toast',
    year: 'Celebration',
  },
  {
    url: 'https://bsplab.weebly.com/uploads/5/4/8/6/54864235/whatsapp-image-2018-01-02-at-1-43-20-pm_orig.jpeg',
    caption: 'Academic Milestone & Lab Gathering',
    year: 'Lab Gathering',
  },
  {
    url: 'https://bsplab.weebly.com/uploads/5/4/8/6/54864235/published/whatsapp-image-2018-01-02-at-1-43-21-pm.jpeg?1514893940',
    caption: 'BSPLab Team Event at Ben-Gurion University',
    year: 'BGU Event',
  },
];
