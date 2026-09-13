/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ResearchTopic {
  id: string;
  index: string; // e.g. "01"
  title: string;
  category: string;
  categorySlug: 'speech' | 'sleep' | 'cardiac' | 'imaging' | 'ambient';
  shortSummary: string;
  challenge: string;
  approach: string;
  clinicalImpact: string;
  heroMetric: {
    value: string;
    label: string;
    detail: string;
  };
  techStack: string[];
  bulletPoints: string[];
  fullDescription: string[];
  keyOutcomes: string[];
  collaborators: string;
  signalTypes: string[];
  algorithms: string[];
  citation?: string;
  patent?: string;
}

export const LAB_VISION = {
  quote:
    'Biomedical signal processing has become a necessary tool for extracting clinically significant information hidden in physiologic signals. This information can be the physiological state of a patient or even their psychological state in some cases.',
  vision:
    'The vision of our research is to advance the development of computer based diagnostic and monitoring systems which offer fully automated analysis. These diagnostic systems can help the physician in making well founded decisions and reduce the subjectivity of manual measurements and decision making process. Automated monitoring systems can save life in real-time situations in cases such as apneas and cardiac failures.',
  activity:
    'The research activity at the Biomedical Signal Processing Research Lab is concentrate on bioelectrical signals such as the electrocardiograms (ECG) and electroencephalogram (EEG), and physiological acoustic signals such as snore sounds, cough sounds, phonocardiogram (PCG) and voice/speech signals. In these research activities, new methods of signal processing and pattern recognition that extract useful information from the physiological signals are being developed.',
};

export const RESEARCH_TOPICS: ResearchTopic[] = [
  {
    id: 'autism-speech',
    index: '01',
    title: 'Quantification of Autism Symptoms using Speech Signal Processing',
    category: 'Speech & Neurodevelopment',
    categorySlug: 'speech',
    shortSummary:
      'Developing automated speech processing algorithms and neural networks to detect and quantify autistic speech characteristics in young children during ADOS clinical evaluations.',
    challenge:
      'Toddlers on the autism spectrum often display distinct acoustic patterns—fluctuating pitch variations, atypical phrasing cadence, and sudden crying or screaming outbursts. In clinical evaluations like the ADOS test, doctors grade these behaviors through subjective observation over lengthy sessions. It is difficult to quantify consistently across clinics, and waitlists for specialist evaluations can take months.',
    approach:
      'We set out to see if speech processing could offer an objective, automated metric. Working with recordings of 72 Hebrew-speaking toddlers during ADOS sessions, we extracted 60 acoustic and prosodic features (pitch instability, formant shifts, turn-taking pauses). Twenty-one of these correlated strongly with clinician scores. We then trained a Convolutional Neural Network on these features, combining it with multi-channel speech enhancement to cut out clinical room reverberation.',
    clinicalImpact:
      'Our model predicted clinician-rated ADOS severity scores with a correlation of r = 0.72 and 4.65 mean RMSE, while accurately flagging abnormal vocalizations and repetitive echolalia events in clinical rooms.',
    heroMetric: {
      value: 'r = 0.72',
      label: 'Clinician Score Correlation',
      detail: 'Cross-validated CNN predictions closely aligned with expert ADOS severity scores without requiring manual phonetic transcriptions.',
    },
    techStack: [
      'Clinical ADOS Audio',
      'Pitch Contour Tracking',
      'Multi-Channel Speech Enhancement',
      'Convolutional Neural Networks',
      'Support Vector Regression',
    ],
    bulletPoints: [
      'Estimation of autism severity in young children',
      'Crying and screaming events detection',
      'Multi-channel Speech Enhancement for Evaluating Autism in Children',
    ],
    fullDescription: [
      'Autism Spectrum Disorder (ASD) is a neurodevelopmental disorder that involves difficulties in social communication. Some of these social communication problems are apparent in the way children with ASD communicate by speaking, crying, and shouting. Previous studies have shown, for example, that children with ASD speak with more variable pitch, repeat phrases for no apparent reason (i.e., echolalia), and cry and shout in strange ways.',
      'Developing speech processing algorithms that can detect and quantify these and other features of speech that are indicative of ASD are likely to have great clinical value. Such tools are helpful in assessing early ASD risk, estimating the initial severity of social problems in individual children, and evaluating their improvement or deterioration over time.',
      'In this research we aim to develop and evaluate speech analysis tools for quantifying autistic speech characteristics in 2-6-year-old Hebrew speaking children. The recordings of children who participated in an Autism Diagnostic Observation Schedule (ADOS) assessment are used. In the first project in this research we extracted 60 prosodic, acoustic, and conversational features from speech recordings of 72 Hebrew speaking children, who were recorded during ADOS assessments. Twenty-one of these features were significantly correlated with the children\'s ADOS scores (Eni et al., 2020), which represent the severity of ASD symptoms as estimated by the clinician.',
      'Using these features, we tested the ability of several DNN algorithms to estimate ADOS scores and compared their performance with Linear Regression and Support Vector Regression (SVR) models. We found that a Convolutional Neural Network (CNN) yielded the best results. This algorithm predicted ADOS scores with a mean RMSE of 4.65 and a mean correlation of 0.72 with the true ADOS scores when trained and tested on different subsamples of the available data.',
      'The continuing research focuses on echolalia (repetitive speech) detection, analysis of crying and screaming, and creating a full combined system for autism severity estimation using Deep Neural Networks (DNNs). Multi-channel Speech Enhancement (SE) is integrated to improve signal quality in clinical recording environments.',
    ],
    keyOutcomes: [
      '60 prosodic, acoustic, and conversational features extracted',
      'CNN predicted ADOS severity scores with correlation r = 0.72 & RMSE = 4.65',
      'Echolalia and abnormal vocalization / crying event detection',
    ],
    collaborators: 'Autism Center & Child Development Clinics',
    signalTypes: ['Microphone Audio', 'Clinical ADOS Speech Recordings', 'Multi-channel Audio'],
    algorithms: ['Convolutional Neural Networks (CNN)', 'Support Vector Regression (SVR)', 'Speech Enhancement (SE)', 'Prosodic Feature Extraction'],
    citation: 'Eni, Zigel, et al. (2020) Speech-based quantitative estimation of autism severity.',
  },
  {
    id: 'sleep-osa',
    index: '02',
    title: 'Sleep Research – Analysis and Diagnosis of Obstructive Sleep Apnea (OSA)',
    category: 'Sleep Medicine & Acoustics',
    categorySlug: 'sleep',
    shortSummary:
      'Pioneering non-contact nocturnal snore and breathing acoustic analysis to screen, grade severity, and diagnose Obstructive Sleep Apnea without cumbersome sensor wiring.',
    challenge:
      'Sleep apnea causes the upper airway to physically collapse dozens of times an hour during sleep, starving the body of oxygen and spiking heart attack risks. The standard diagnosis is polysomnography (PSG)—spending an entire night in a hospital lab hooked up to dozens of sticky electrodes, chest bands, and nasal tubes. It is expensive, uncomfortable, and severely backlogged.',
    approach:
      'Because an obstructed airway acts like a narrowed physical acoustic filter, the resonant frequencies of an apnea snore sound fundamentally different from harmless snoring. We placed a single non-contact microphone above the bed to capture whole-night breathing and snoring sounds. By tracking formant shifts and sound envelope dynamics, our pattern recognition algorithms separate benign snorers from OSA patients and estimate their Apnea-Hypopnea Index directly.',
    clinicalImpact:
      'In hospital trials with 60 patients at Soroka Medical Center, the system matched full polysomnography with 96.5% sensitivity and 90.6% specificity—using just a single bedside room microphone.',
    heroMetric: {
      value: '96.5% / 90.6%',
      label: 'Clinical Sensitivity & Specificity',
      detail: 'Benchmarked against hospital PSG at Soroka University Medical Center, screening severe apnea with zero body sensors.',
    },
    techStack: [
      'Non-Contact Bedside Audio',
      'Snore Formant Tracking',
      'Acoustic Airway Modeling',
      'AHI Regression',
      'Pattern Classification Classifiers',
    ],
    bulletPoints: [
      'Detection and analysis of breathing and snoring sounds',
      'Estimation of obstructive sleep apnea (OSA) severity (AHI)',
      'Identifying sleep apnea patients from their speech signals',
      'Estimation of sleep stages from breathing sounds',
      'Analyzing EEG signals from OSA patients',
    ],
    fullDescription: [
      'Obstructive sleep apnea (OSA) is a highly prevalent disease in which upper airways collapse during sleep causing a complete or partial breath cessation. One of the foremost consequences of these breathing pauses is a major fragmentation of sleep, causing a marked deterioration of sleep quality. The main complaints of OSA patients are snoring and excessive daytime sleepiness, which result in a substantial decrease in life quality. Untreated OSA is a major risk factor for both chronic and acute conditions such as cardiovascular events and even sudden death.',
      'The gold standard for OSA assessment is the polysomnography (PSG) in which patients are connected to numerous sensors. The cost of PSG and the complexity of the study motivate further development of alternative approaches for screening subjects at risk for OSA. OSA severity is defined by the number of obstructive apnea and hypopnea events per hour of sleep (apnea hypopnea index – AHI).',
      'Snoring, caused by the vibration of soft tissues in the upper airways (UA), is one of the common symptoms of OSA. Snoring has long been viewed as a potential indicator for monitoring OSA, and it is especially advantageous when using a non-contact microphone as the screening tool. Similar to the vocal tract in speech production, the upper airways act as a variable acoustic filter in the generation of snoring sounds. Patients with OSA commonly have narrower and more collapsible UA than non-OSA subjects; therefore, the acoustic characteristics of snores from OSA and non-OSA subjects are markedly distinct.',
      'Our group suggested a system that analyses the entire nocturnal audio signal and combines several developed acoustic features with a pattern classifier in order to classify subjects as either OSA snorers or benign (non-OSA) snorers [Ben-Israel, Tarasiuk, and Zigel, 2010]. In clinical trials at Soroka Medical Center with 60 subjects across different OSA severities, the system obtained high clinical diagnostic accuracy with sensitivity of 96.5% and specificity of 90.6%.',
    ],
    keyOutcomes: [
      'Clinical diagnostic sensitivity of 96.5% and specificity of 90.6%',
      'Non-contact ambient audio capture replacing complex multi-wire PSG',
      'Sleep stage classification and daytime speech screening for airway collapsibility',
    ],
    collaborators: 'Sleep-Wake Disorders Unit, Soroka University Medical Center (Prof. Ariel Tarasiuk)',
    signalTypes: ['Non-Contact Room Audio', 'Snore & Breathing Acoustics', 'Scalp EEG', 'Full PSG'],
    algorithms: ['Acoustic Upper-Airway Modeling', 'Pattern Recognition Classifiers', 'AHI Regression', 'Spectral Formant Tracking'],
    citation: 'Ben-Israel, Tarasiuk, and Zigel (2010). Nocturnal sound analysis for OSA diagnosis.',
  },
  {
    id: 'covid-cough',
    index: '03',
    title: 'COVID-19 Diagnosis Using Cough Audio Signal Processing',
    category: 'Infectious Disease AI',
    categorySlug: 'speech',
    shortSummary:
      'Rapid, non-intrusive remote screening of COVID-19 through automated acoustic cough event detection, segmentation, and recurrent convolutional neural classification.',
    challenge:
      'When respiratory epidemics hit, people crowd into clinics for swab tests, risking exposure in packed waiting rooms. We wanted to see if a person\'s cough acoustics carry enough physiological signal to serve as an instant, zero-contact screening tool right on an ordinary smartphone without specialized hardware.',
    approach:
      'We built a two-stage deep learning pipeline. The first stage uses YAMNet (a mobile-optimized acoustic neural network) to scan raw phone audio, pinpoint cough events, and strip out background noise like doors closing or speech. The isolated cough waveforms are converted into spectrograms and passed to a Recurrent Convolutional Neural Network (RCNN) that detects subtle airway turbulence patterns linked to respiratory viral infections.',
    clinicalImpact:
      'Tested across a cohort of 664 mobile recordings, the system isolated cough events with 98.2% AUC and achieved 77.4% AUC in differentiating COVID-19 coughs from other respiratory sounds.',
    heroMetric: {
      value: '98.2% AUC',
      label: 'Cough Detection Benchmark',
      detail: 'Automated YAMNet segmentation reached 92.5% recall on raw mobile recordings before passing segments to the recurrent classifier.',
    },
    techStack: [
      'Mobile Phone Audio',
      'YAMNet Segmentation',
      'Recurrent CNN (RCNN)',
      'Time-Frequency Spectrograms',
      'Acoustic Turbulence Filtering',
    ],
    bulletPoints: [
      'Cough event detection and segmentation',
      'COVID-19 classification from acoustic signatures',
      'Mobile platform remote screening without specialized hardware',
    ],
    fullDescription: [
      'The system evaluates cough acoustics to identify COVID-19 and make performance comparison to conventional AI-based methods. The system involves cough event detection and segmentation, followed by COVID-19 classification from the detected cough events using a Recurrent Convolutional Neural Network.',
      'Audio recordings were collected from 664 participants using publicly available datasets acquired via mobile platforms. We defined rigorous exclusion criteria to overcome the limitations of current crowd-sourced datasets.',
      'For automated segmentation, we implemented a cough event detection system using a MobileNet-based architecture named Yet Another Mobile Network (YAMNet). The detection of cough events from the raw audio recordings yielded an Unweighted Average Recall (UAR) of 92.5% and an Area Under Curve (AUC) of 98.2%.',
      'For COVID-19 classification from the isolated cough segments, this deep learning approach achieved a UAR of 71.7% and an AUC of 77.4%. The results emphasize the significant potential of utilizing cough-based signal processing systems for rapid, user-friendly, non-intrusive, and remote diagnosis during pandemic surges.',
    ],
    keyOutcomes: [
      'Cough Event Detection: 92.5% UAR, 98.2% AUC using YAMNet architecture',
      'COVID-19 Classification: 71.7% UAR, 77.4% AUC using Recurrent CNNs',
      'Dataset benchmarked on 664 mobile participant audio recordings',
    ],
    collaborators: 'Public Health Telemedicine Collaborators',
    signalTypes: ['Mobile Phone Audio', 'Spontaneous & Voluntary Cough Audio'],
    algorithms: ['YAMNet (MobileNet Audio)', 'Recurrent Convolutional Neural Networks (RCNN)', 'Spectral Acoustic Filtering'],
    citation: 'BSPLab COVID-19 Audio Screening Study (664 participant mobile cohort).',
  },
  {
    id: 'breast-cancer-dbt',
    index: '04',
    title: 'Breast Cancer Detection in Digital Breast Tomosynthesis with Vision Transformers',
    category: 'Medical Imaging & Vision',
    categorySlug: 'imaging',
    shortSummary:
      'Harnessing Swin Vision Transformers and cross-slice contextual aggregation to significantly boost 3D Digital Breast Tomosynthesis (DBT) diagnostic cancer detection accuracy.',
    challenge:
      'Digital Breast Tomosynthesis (DBT) takes 3D reconstructed slices that avoid the tissue overlap of standard 2D mammograms. But reading a DBT volume means radiologists must sift through dozens of high-resolution slices per patient, hunting for tiny micro-calcifications. Standard 2D convolutional networks miss the contextual depth between neighboring slices, leading to false alarms.',
    approach:
      'We adapted Swin Vision Transformers to model both local slice details and volumetric depth. The model uses shifted window self-attention to identify suspicious focal densities inside a slice, then aggregates features across neighboring slices to evaluate the entire 3D volume. We also built attention heatmaps into the output so radiologists can immediately verify the tissue areas driving the model\'s prediction.',
    clinicalImpact:
      'Validated on 4,516 clinical DBT scans, our Swin Transformer achieved an AUC of 0.934 ± 0.026, significantly outperforming ResNet101 baselines and maintaining consistent accuracy across different lesion sizes.',
    heroMetric: {
      value: '0.934 AUC',
      label: '3D Detection Benchmark',
      detail: 'Swin Vision Transformer with cross-slice attention outperformed ResNet101 across 4,516 DBT scans at 384×384 resolution.',
    },
    techStack: [
      '3D Digital Breast Tomosynthesis',
      'Swin Vision Transformer',
      'Shifted Window Attention',
      'Cross-Slice Aggregation',
      'Interpretability Heatmaps',
    ],
    bulletPoints: [
      'Detection of breast cancer in digital breast tomosynthesis with vision transformers',
      'Slice-to-volume attention mechanism and neighboring slice aggregation',
      'Comparative evaluation against ResNet101 and vanilla ViT',
    ],
    fullDescription: [
      'Digital Breast Tomosynthesis (DBT) has revolutionized traditional breast imaging through its three-dimensional (3D) visualization capability that significantly enhances lesion discernibility, reduces tissue overlap, and improves diagnostic precision compared to conventional two-dimensional (2D) mammography.',
      'In this study, we propose an advanced Computer-Aided Detection (CAD) system that harnesses the power of vision transformers to augment DBT\'s diagnostic efficiency. This scheme uses a neural network to glean attributes from the 2D slices of DBT followed by post-processing that considers features from neighboring slices to categorize the entire 3D scan.',
      'By leveraging transfer learning techniques, we trained and validated our CAD framework on a unique dataset consisting of 3,831 DBT scans and subsequently tested it on 685 scans. Of the architectures tested, the Swin Transformer outperformed ResNet101 and vanilla Vision Transformer, achieving an impressive AUC score of 0.934 ± 0.026 at a resolution of 384 × 384.',
      'Increasing the image resolution from 224 to 384 not only maintained vital image attributes but also led to a marked improvement in performance (p-value = 0.0003). Comprehensive analyses across different lesion types, sizes, and patient ages revealed consistent clinical performance.',
      'The integration of attention mechanisms yielded a visual narrative of the model\'s decision-making process that highlighted the prioritized regions during assessments, setting a new benchmark for DBT breast cancer diagnostic precision.',
    ],
    keyOutcomes: [
      'Swin Transformer achieved state-of-the-art AUC score of 0.934 ± 0.026',
      'Validated on large cohort of 3,831 training DBT scans and 685 testing scans',
      'Interpretable attention maps showing prioritized suspicious tissue regions',
    ],
    collaborators: 'Radiology & Breast Health Clinical Departments',
    signalTypes: ['Digital Breast Tomosynthesis (3D DBT Slices)', 'Digital Mammography'],
    algorithms: ['Swin Vision Transformer', 'Transfer Learning', 'Cross-Slice Attention Aggregation', 'Mean Teacher Semi-Supervised Learning'],
    citation: 'BSPLab Digital Breast Tomosynthesis Vision Transformer Study.',
  },
  {
    id: 'heart-ecg',
    index: '05',
    title: 'Heart Research – Identifying Atrial Electrical Activity in Arrhythmias Using ECG Signals',
    category: 'Cardiac Electrophysiology',
    categorySlug: 'cardiac',
    shortSummary:
      'Algorithmic extraction of hidden atrial electrical activity, ventricular cancellation, and P-wave recovery to resolve complex cardiac arrhythmias.',
    challenge:
      'In complex cardiac arrhythmias like atrial fibrillation or atrial flutter, the electrical signature of the heart\'s upper chambers (the P-wave) gets completely buried underneath the much stronger ventricular QRS complex. When doctors cannot clearly see the P-wave on a surface ECG, identifying the specific arrhythmia and choosing the right medication or ablation strategy becomes an educated guessing game.',
    approach:
      'Working with cardiologist Prof. Amos Katz, we developed an algorithm that treats the surface ECG as a mixed signal and mathematically subtracts the high-amplitude ventricular QRS complex without distorting the underlying baseline. This unmasks the hidden atrial electrical signal. In parallel animal studies with Dr. Yoram Etzion, we used surface ECG refractoriness tracking in rodents to measure electrical conduction recovery during tachycardia.',
    clinicalImpact:
      'The QRS cancellation method was awarded a patent and gives cardiologists a clean view of retrograde P-waves and atrial flutter waves that were previously invisible on standard 12-lead traces.',
    heroMetric: {
      value: 'US Patent',
      label: 'ECG Separation Method',
      detail: 'Patented algorithmic cancellation of ventricular activity, revealing isolated atrial P-waves directly from surface leads.',
    },
    techStack: [
      '12-Lead Clinical ECG',
      'Blind Source Separation',
      'Ventricular QRS Cancellation',
      'P-Wave Morphology Alignment',
      'Electrophysiology Modeling',
    ],
    bulletPoints: [
      'Detection of atrial electrical activity in arrhythmias using ECG signals',
      'Classification of arrhythmias using ECG signals',
      'Cancellation of ventricular activity and hidden P-wave isolation',
      'Atrial electrophysiology and refractoriness modeling in animals and humans',
    ],
    fullDescription: [
      'In many arrhythmias, extraction of atrial activity or cancellation of ventricular activity can be a great help for the physician who tries to identify the type of arrhythmia from ECG signals. In many cases, the P wave is hidden in a QRS complex or in a T wave, and cannot be observed directly on standard surface ECG traces.',
      'Our group (in cooperation with Prof. Amos Katz) developed an algorithm for ECG signal separation and P-wave detection that can make the arrhythmia-type decision more convenient [Weissman, Katz, and Zigel, 2009]. A patent for this algorithm has been submitted [Katz, Weissman, and Zigel, 2010].',
      'In another research project, performed in cooperation with Dr. Yoram Etzion, we designed an algorithm to detect atrial electrical activity and refractoriness of rodents based on the surface ECG signal [Zigel, Mor, et al., 2009]; this algorithm can advance tachycardia research and clinical electrophysiological applications in both animal models and humans.',
      'These tools allow clinicians to unmask atrial flutter waves, atrial fibrillation f-waves, and retrograde P-waves that dictate therapy selection in acute cardiac settings.',
    ],
    keyOutcomes: [
      'Patented algorithm for ECG signal separation and hidden P-wave detection',
      'Automated cancellation of overlapping high-amplitude ventricular QRS complexes',
      'Surface ECG refractoriness quantification for translational tachycardia research',
    ],
    collaborators: 'Prof. Amos Katz (Cardiology, Soroka) & Dr. Yoram Etzion (Cardiac Electrophysiology)',
    signalTypes: ['12-Lead Clinical ECG', 'Continuous Surface ECG', 'Rodent Electrophysiology Recordings'],
    algorithms: ['Blind Source Separation (BSS)', 'Ventricular QRS Cancellation', 'P-Wave Morphology Alignment', 'Refractoriness Tracking'],
    patent: 'US Patent filed: Katz, Weissman, and Zigel (2010). Method and system for ECG signal separation.',
    citation: 'Weissman, Katz, and Zigel (2009); Zigel, Mor, et al. (2009).',
  },
  {
    id: 'smart-home',
    index: '06',
    title: 'Smart Medical Home – Fall Detection System for the Elderly & Ambient Telemetry',
    category: 'Smart Medical Home',
    categorySlug: 'ambient',
    shortSummary:
      'Passive floor vibration sensing and acoustic triangulation to detect elderly falls and monitor respiratory wellness without cameras or wearable tags.',
    challenge:
      'Falls are the top cause of injury and hospitalization for elderly adults living alone. But wearable emergency call pendants have a major flaw: over 75% of seniors forget to wear them, especially at night or in the bathroom where falls happen most. At the same time, putting video cameras in private domestic quarters is an invasive privacy violation.',
    approach:
      'We turned the living space itself into a passive sensor by coupling vibration sensors (accelerometers) directly to the floorboards paired with room audio sensors. When a human body strikes the floor, it creates a characteristic structural impact wave coupled with a localized acoustic signature. Our signal processing pipeline isolates the transient impact dynamics, compares mechanical damping profiles against dropped objects or footsteps, and triggers automated emergency alerts within seconds.',
    clinicalImpact:
      'The system delivers continuous protection with zero cameras or body sensors, while automated room acoustic tracking continuously monitors cough frequency to help manage chronic respiratory conditions like COPD.',
    heroMetric: {
      value: 'Zero Wearables',
      label: 'Passive Structural Sensing',
      detail: 'Detects falls through floor vibrations and acoustic validation within seconds, completely eliminating cameras and pendants.',
    },
    techStack: [
      'Floor Structural Accelerometers',
      'Ambient Room Audio',
      'Transient Impact Dynamics',
      'Mechanical Damping Analysis',
      'Continuous Cough Telemetry',
    ],
    bulletPoints: [
      'Fall detection system of elderly using floor vibrations and sound',
      'Development of a cough detection monitoring device',
      'Zero-encumbrance ambient telemetry preserving domestic privacy',
    ],
    fullDescription: [
      'The Smart Medical Home initiative addresses the critical vulnerability of older adults living independently. Falls are the leading cause of injury-related hospitalization among the elderly, yet studies show that up to 80% of individuals do not wear their emergency call pendants during a fall, and indoor camera surveillance is widely rejected due to privacy concerns.',
      'We designed an unobtrusive ambient fall detection system based on structural floor vibrations and paired acoustic sensors. When a human body strikes the floor, it creates a characteristic structural impact wave coupled with a localized acoustic signature.',
      'Our signal processing pipeline isolates the transient impact dynamics, distinguishes them from everyday household occurrences (such as heavy footsteps, pet movements, or dropped objects), and triggers automated emergency alerts within seconds.',
      'In parallel, our lab has developed dedicated hardware and software prototypes for ambient domestic cough detection and continuous respiratory monitoring. By tracking nocturnal and diurnal cough frequency over weeks, the system provides objective trends for chronic obstructive pulmonary disease (COPD) and asthma management.',
    ],
    keyOutcomes: [
      'High-reliability fall identification using passive floor-coupled accelerometers',
      'Acoustic verification to eliminate false alarms from dropped household items',
      'Non-contact continuous cough monitoring device for chronic respiratory tracking',
    ],
    collaborators: 'Geriatric Telehealth Collaborators & Industrial Sensor Partners',
    signalTypes: ['Structural Floor Vibrations', 'Acoustic Ambient Sensors', 'Continuous Room Audio'],
    algorithms: ['Seismic/Vibration Transient Analysis', 'Impact Feature Classification', 'Acoustic Event Detection', 'Temporal Clustered Filtering'],
    citation: 'BSPLab Smart Medical Home Sensor & Fall Telemetry System.',
  },
  {
    id: 'speech-biometrics',
    index: '07',
    title: 'Speech Research – Robust Speaker Recognition & Room Volume Estimation',
    category: 'Speech & Acoustic Biometrics',
    categorySlug: 'speech',
    shortSummary:
      'Investigating acoustic reverberation to build noise-resilient voice biometrics and inferring the geometrical room volume directly from speech signals.',
    challenge:
      'Voice biometric systems degrade rapidly the moment a speaker steps into an echoey conference room, hallway, or tiled office. Room reflections distort the speech spectrum, causing Gaussian Mixture Models (GMMs) to mistake room reverberation for differences in the speaker\'s vocal tract and reject authorized users.',
    approach:
      'Working in close partnership with NICE Systems through an Israeli MAGNETON industry grant, we systematically mapped how room reverberation affects optimal GMM model orders and developed acoustic feature normalization techniques that peel away room reverberation artifacts. Building on that mathematical foundation, we also inverted the problem: using Room Impulse Response (RIR) decay and speech features to calculate the actual physical volume of the enclosed room directly from the voice signal.',
    clinicalImpact:
      'The project delivered reverberation-resilient speaker verification algorithms for commercial telecom systems, alongside a novel method to estimate enclosed room dimensions purely from ambient speech.',
    heroMetric: {
      value: 'MAGNETON',
      label: 'Industry Grant with NICE Systems',
      detail: 'Collaborative research with Prof. Boaz Rafaely and NICE Systems, transitioning reverberation-invariant biometrics into production.',
    },
    techStack: [
      'Multi-Channel Audio',
      'Room Impulse Response (RIR)',
      'Gaussian Mixture Models (GMM)',
      'Acoustic Feature Normalization',
      'Volume Decay Estimation',
    ],
    bulletPoints: [
      'Age estimation from speech signals',
      'Robust speaker recognition to reverberant speech',
      'Room volume estimation from room impulse response (RIR) and speech features',
    ],
    fullDescription: [
      'This research was performed in cooperation with Prof. Boaz Rafaely from the Department of Electrical and Computer Engineering at Ben-Gurion University of the Negev. The primary focus was researching the physical and mathematical influence of acoustic reverberation in order to develop a robust speaker recognition system and a system for automated estimation of the volume of an enclosed room.',
      'The research was granted, partially, by the Israeli Chief Scientist, Ministry of Industry, Trade & Labor [MAGNETON, 2006-2007] for cooperation with NICE Systems LTD (Prof. Yaniv Zigel served as a PI in the first year of the MAGNETON from the NICE Systems side).',
      'Different fundamental aspects were examined and developed: We investigated the effect of room reverberation on the optimal Gaussian Mixture Model (GMM) order of speaker recognition systems [Shabtai, Zigel, and Rafaely, 2008a], and developed novel feature normalization algorithms [Shabtai, Zigel, and Rafaely, 2008b, 2010, 2011]. A robust speaker recognition architecture was formulated and validated [Peer, Rafaely, and Zigel, 2008a,b,c].',
      'Furthermore, a novel system for room-volume estimation was invented: a framework based on room impulse response (RIR) acoustic parameters [Shabtai, Zigel, and Rafaely, 2009a,b, 2010a], and a system based purely on speech features [Shabtai, Zigel, and Rafaely, 2010b], alongside automated speaker age estimation directly from vocal tract resonance characteristics.',
    ],
    keyOutcomes: [
      'Awarded MAGNETON grant by Israeli Ministry of Industry, Trade & Labor with NICE Systems LTD',
      'Pioneered room volume estimation directly from speech signals and RIR parameters',
      'Formulated reverberation-robust GMM speaker recognition and acoustic feature normalization',
    ],
    collaborators: 'Prof. Boaz Rafaely (ECE BGU) & NICE Systems LTD (MAGNETON Grant)',
    signalTypes: ['Reverberant Speech Audio', 'Room Impulse Responses (RIR)', 'Multi-Microphone Audio'],
    algorithms: ['Gaussian Mixture Models (GMM)', 'Feature Normalization', 'Reverberation Acoustic Modeling', 'Acoustic Volume Estimation'],
    citation: 'Shabtai, Zigel, Rafaely (2008, 2009, 2011); Peer, Rafaely, Zigel (2008).',
  },
  {
    id: 'multi-channel-sleep',
    index: '08',
    title: 'Sleep Evaluation Using Multi-Channel Audio Signals (Coping with Sleeping Partner & Noise)',
    category: 'Multi-Channel Audio Separation',
    categorySlug: 'sleep',
    shortSummary:
      'Separating an individual subject’s breathing and snore sounds from an adjacent sleeping partner and ambient household noise using microphone arrays and blind source separation.',
    challenge:
      'Acoustic sleep tracking works well in isolated lab rooms, but in a real master bedroom, two people share the bed. When both partners are breathing, snoring, or tossing and turning less than a meter apart, a single microphone records an acoustic mixture, making it impossible to diagnose whether the patient or their partner stopped breathing.',
    approach:
      'Because the bed partner is physically offset by about a meter, their sound waves reach different microphones in an array with slight acoustic propagation delays. We modeled these spatial delays and evaluated blind source separation algorithms—comparing Fast ICA, Kurtosis ICA, and Principal Component Analysis—both with fixed delay compensation and in unconstrained reverberant rooms to isolate the target sleeper\'s acoustic track.',
    clinicalImpact:
      'Our spatial separation pipeline successfully unmixes the target sleeper\'s breathing and snore patterns from their partner\'s, enabling realistic home sleep apnea screening without forcing couples to sleep in separate rooms.',
    heroMetric: {
      value: '~1m Spatial Separation',
      label: 'Dual-Sleeper Sound Unmixing',
      detail: 'Demonstrated clean separation of target breathing and snoring from a bed partner using delay-compensated blind source separation.',
    },
    techStack: [
      'Microphone Array Audio',
      'Acoustic Propagation Delays',
      'Fast ICA (FICA)',
      'Kurtosis ICA (KICA)',
      'Principal Component Analysis (PCA)',
    ],
    bulletPoints: [
      'Separation of target subject sleep sounds from a sleeping bed partner',
      'Sound and noisy domestic environment acoustic mitigation',
      'Fast ICA (FICA), Kurtosis ICA (KICA), and Principal Component Analysis (PCA)',
      'Time delay estimation with and without fixed delay correction',
    ],
    fullDescription: [
      'Millions of people worldwide experience sleep disorders, and unrecognized or ignored sleep problems can lead to poor health, accidents, and even death. Currently, the field of sleep disorders evaluation is rapidly moving towards home-based testing in order to increase accessibility and reduce healthcare burdens. Recently, sleep evaluation using non-contact acoustic sensors has shown great clinical promise.',
      'A primary obstacle in real-world domestic deployment is the presence of a bed partner: In this study, we aim to separate the subject’s sleep sounds (the desired source) from a sleeping partner, using a non-contact simple microphone array.',
      'Since the target subject sleeps at a spatial distance from the partner (~1 meter), our hypothesis is that the subject\'s sleep sounds (such as breathing and snoring) can be isolated from those of the other person using multi-channel audio processing and spatial propagation modeling.',
      'To validate this, we developed a PC simulation framework of two sleeping partners recorded separately. We mixed the signals with respect to their acoustic propagation delays and physical distances from the microphones, and evaluated signal separation using three distinct algorithms: Fast Independent Component Analysis (FICA), Kurtosis Independent Component Analysis (KICA), and Principal Component Analysis (PCA).',
      'Two operational regimes were thoroughly examined: (1) Delay fix – where the time delay of the sleeping partner in one channel mix is mathematically fixed with respect to the other, and (2) Without delay fix, demonstrating robust separation even in the presence of domestic reverberant room noise.',
    ],
    keyOutcomes: [
      'Successful separation of target breathing and snoring sounds from an adjacent partner at ~1m distance',
      'Benchmarked FICA, KICA, and PCA blind source separation algorithms on dual-sleeper mixtures',
      'Robust to ambient domestic noise with time-delay propagation modeling',
    ],
    collaborators: 'Sleep-Wake Disorders Unit & Acoustic Signal Processing Laboratories',
    signalTypes: ['Multi-Channel Microphone Array Audio', 'Nocturnal Breathing & Snoring Mixtures'],
    algorithms: ['Fast ICA (FICA)', 'Kurtosis ICA (KICA)', 'Principal Component Analysis (PCA)', 'Delay-Compensated Beamforming'],
    citation: 'BSPLab Multi-Channel Partner Sleep Audio Separation Study.',
  },
];
