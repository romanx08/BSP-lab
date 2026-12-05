/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ResearchTopic {
  id: string;
  index: string; // e.g. "01"
  title: string;
  category: string;
  categorySlug: 'speech' | 'sleep' | 'imaging' | 'cardiac' | 'respiratory';
  shortSummary: string;
  challenge: string;
  approach: string;
  clinicalImpact: string;
  heroMetric: {
    value: string;
    label: string;
    detail: string;
  };
  figureCaption: string;
  figureSource: string;
  protocol: {
    cohort: string;
    referenceStandard: string;
    acquisition: string;
    clinicalPartner: string;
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
    'The research activity at the Biomedical Signal Processing Research Lab is concentrated on bioelectrical signals such as electrocardiograms (ECG) and electroencephalograms (EEG), and physiological acoustic signals such as snore sounds, cough sounds, phonocardiograms (PCG), and voice/speech signals. In these research activities, new methods of signal processing and pattern recognition that extract useful information from physiological signals are being developed.',
};

export const RESEARCH_TOPICS: ResearchTopic[] = [
  {
    id: 'autism-speech',
    index: '01',
    title: 'Quantification of Autism Symptoms Using Speech Signal Processing',
    category: 'Speech & Neurodevelopment',
    categorySlug: 'speech',
    shortSummary:
      'Automated extraction of acoustic, prosodic, and conversational features from clinical ADOS-2 recordings to quantify social communication symptom severity in children with Autism Spectrum Disorder (ASD).',
    challenge:
      'Children with Autism Spectrum Disorder (ASD) exhibit atypical vocal and speech characteristics, including altered pitch variability, atypical prosody, echolalia, and distinct crying or screaming patterns. Standard clinical assessments such as the Autism Diagnostic Observation Schedule (ADOS-2) rely on manual observation and scoring by trained clinicians, which is time-intensive and subject to inter-rater variability across clinical evaluations.',
    approach:
      'We developed the open-source ASDSpeech framework and deep neural network pipelines to extract acoustic, prosodic, and conversational features (including pitch, formants, jitter, voicing, energy, zero-crossing rate, spectral slope, duration, and vocalization quantity) from clinical ADOS recordings. Supporting modules address speaker diarization in noisy clinical rooms, multi-channel speech enhancement, and transfer-learning detection of crying and screaming events.',
    clinicalImpact:
      'Evaluated on 99,193 vocalizations from 197 children across 258 ADOS-2 assessments (Translational Psychiatry, 2025), ASDSpeech estimated total ADOS-2 scores with significant correlation to clinician ratings across longitudinal assessments spaced 1–2 years apart (T1: r(59) = 0.544, p < 0.0001; T2: r(59) = 0.605, p < 0.0001), with highest accuracy in quantifying Social Affect symptoms.',
    heroMetric: {
      value: 'r = 0.605',
      label: 'Longitudinal ADOS-2 Correlation (n = 197)',
      detail:
        'ASDSpeech correlated significantly with clinician ADOS-2 scores at T1 (r = 0.544) and T2 (r = 0.605, p < 0.0001) on 61 independently tested children; earlier CNN regression on 72 children achieved r = 0.72 (RMSE = 4.65).',
    },
    figureCaption:
      'Fig. 1 — Pearson correlation coefficients between 49 extracted acoustic, prosodic, and conversational speech features and clinician-rated ADOS-2 Total, Social Affect (SA), and RRB scores in the training cohort (n = 136).',
    figureSource:
      'Eni, Zigel et al., Translational Psychiatry 15, 14 (2025) • DOI: 10.1038/s41398-025-03233-6',
    protocol: {
      cohort: '197 children with ASD across 258 ADOS-2 assessments (99,193 vocalizations; 136 train, 61 longitudinal test)',
      referenceStandard: 'Clinician-administered ADOS-2 (Total, Social Affect, and RRB scores)',
      acquisition: 'Clinical assessment room recordings with speaker diarization & multi-channel speech enhancement',
      clinicalPartner: 'Azrieli National Centre for Autism and Neurodevelopment Research & Soroka University Medical Center',
    },
    techStack: [
      'ASDSpeech (Open-Source)',
      'ADOS-2 Clinical Audio',
      'Speaker Diarization',
      'Multi-Channel Speech Enhancement',
      'Convolutional Neural Networks (CNN)',
      'Transfer Learning',
    ],
    bulletPoints: [
      'Longitudinal quantification of ASD social communication severity (ASDSpeech)',
      'Speaker diarization and multi-channel speech enhancement in clinical rooms',
      'Detection of crying, screaming, and repetitive speech (echolalia) events',
    ],
    fullDescription: [
      'Autism Spectrum Disorder (ASD) is a neurodevelopmental condition characterized by difficulties in social communication and restricted or repetitive behaviors. Differences in vocal production—such as pitch variability, prosodic contour, conversational turn-taking, crying, and screaming—provide measurable acoustic markers during clinical interaction.',
      'In an initial study of 72 Hebrew-speaking children (ages 2–6) recorded during ADOS assessments (Eni et al., IEEE Access, 2020), 60 prosodic, acoustic, and conversational features were extracted, of which 21 correlated significantly with clinician-assigned ADOS scores. A Convolutional Neural Network (CNN) outperformed Linear Regression and Support Vector Regression, predicting ADOS scores with a mean correlation of r = 0.72 and mean RMSE of 4.65.',
      'In subsequent longitudinal work (Eni, Zigel et al., Translational Psychiatry, 2025), we developed and validated ASDSpeech on 99,193 vocalizations from 197 children with ASD across 258 ADOS-2 assessments (136 children for training; 61 independent children assessed twice, 1–2 years apart, for testing). Estimated total ADOS-2 scores correlated significantly with clinician scores at both timepoints (r(59) = 0.544 at T1 and r(59) = 0.605 at T2, p < 0.0001), particularly for Social Affect scores.',
      'Complementary laboratory studies address noisy clinical recording conditions through automated speaker diarization (Gorodetski et al., IEEE EMBC, 2019; Eni et al., IEEE EMBC, 2022), multi-channel speech enhancement (Mizrahi et al., IEEE EMBS-TAU, 2022), and transfer-learning identification of crying and screaming episodes (Eni, Dinstein & Zigel, IEEE TCSS, 2026).',
    ],
    keyOutcomes: [
      'Validated ASDSpeech on 99,193 vocalizations from 197 children across 258 ADOS-2 assessments (Translational Psychiatry, 2025)',
      'Significant longitudinal correlation with clinician ADOS-2 scores at T1 (r = 0.544) and T2 (r = 0.605), p < 0.0001',
      'CNN regression on 72 children achieved r = 0.72 and mean RMSE = 4.65 (IEEE Access, 2020)',
    ],
    collaborators: 'Azrieli National Centre for Autism and Neurodevelopment Research (Prof. Ilan Dinstein) & Soroka University Medical Center',
    signalTypes: ['Clinical ADOS-2 Speech Recordings', 'Multi-Channel Microphone Audio'],
    algorithms: [
      'ASDSpeech Feature Pipeline',
      'Convolutional Neural Networks (CNN)',
      'Support Vector Regression (SVR)',
      'Speaker Diarization & Speech Enhancement',
      'Transfer Learning',
    ],
    citation:
      'Eni, M., Zigel, Y., Ilan, M., Michaelovski, A., Golan, H.M., Meiri, G., Menashe, I., & Dinstein, I. (2025). Reliably quantifying the severity of social symptoms in children with autism using ASDSpeech. Translational Psychiatry, 15(1), 14. DOI: 10.1038/s41398-025-03233-6; Eni et al. (2020), IEEE Access, 8.',
  },
  {
    id: 'sleep-research',
    index: '02',
    title: 'Sleep Research: Non-Contact Acoustic Analysis of Sleep Apnea & Sleep Architecture',
    category: 'Sleep Medicine & Acoustics',
    categorySlug: 'sleep',
    shortSummary:
      'Non-contact nocturnal breathing, snoring, and awake speech signal processing for Obstructive Sleep Apnea (OSA) severity estimation, macro-sleep staging, and multi-channel partner sound separation.',
    challenge:
      'Obstructive Sleep Apnea (OSA) is characterized by recurrent upper-airway collapse during sleep, causing sleep fragmentation and elevated cardiovascular risk. Full-night in-laboratory polysomnography (PSG) is the clinical diagnostic reference standard, but requires numerous body-contact electrodes and specialized sleep laboratory resources. Extending acoustic sleep assessment to home environments further requires robustness to ambient noise and bed-partner sounds.',
    approach:
      'In collaboration with the Sleep-Wake Disorders Unit at Soroka University Medical Center, our lab models the upper airway as an acoustic filter and analyzes whole-night non-contact microphone recordings (as well as awake speech signals). We developed algorithms for automated snoring event detection, Apnea-Hypopnea Index (AHI) estimation, sleep-wake and macro-sleep stage classification via feed-forward neural networks, pediatric OSA EEG slow-wave analysis, and multi-channel blind source separation (FICA, KICA, PCA) to isolate a target sleeper from an adjacent bed partner (~1 m separation).',
    clinicalImpact:
      'Validated against synchronized hospital PSG, nocturnal sound analysis achieved 87% epoch-by-epoch agreement (Cohen\'s κ = 0.7) for macro-sleep staging across 250 patients (Scientific Reports, 2018), while whole-night snore-based AHI estimation correlated with PSG AHI at r² = 0.81 across 90 subjects (SLEEP, 2012).',
    heroMetric: {
      value: '87% / κ = 0.7',
      label: 'PSG Macro-Sleep Stage Agreement (n = 250)',
      detail:
        'Epoch-by-epoch agreement on 30-second segments using non-contact nocturnal audio (Scientific Reports, 2018); snore-based AHI estimation achieved r² = 0.81 vs. PSG across 90 subjects (SLEEP, 2012).',
    },
    figureCaption:
      'Fig. 4 — Whole-night clinical PSG hypnogram (A) aligned with non-contact nocturnal acoustic energy (B), snore-likelihood score (SLS) distribution (C), and breathing autocorrelation periodicity (D) over a 450-minute sleep recording.',
    figureSource:
      'Dafna, Tarasiuk & Zigel, PLOS ONE 10(2), e0117382 (2015) • DOI: 10.1371/journal.pone.0117382',
    protocol: {
      cohort: '250 patients undergoing in-lab PSG (sleep staging, 2018); 90 subjects (60 train/test, 30 blind validation; SLEEP, 2012)',
      referenceStandard: 'Synchronized full-night clinical Polysomnography (PSG) scored on 30-second epochs',
      acquisition: 'Directional condenser microphone placed 1 m above the bed, awake speech, & dual-mic arrays',
      clinicalPartner: 'Sleep-Wake Disorders Unit, Soroka University Medical Center (Prof. Ariel Tarasiuk)',
    },
    techStack: [
      'Non-Contact Bedside Audio',
      'Snore-Likelihood Scoring (SLS)',
      'Feed-Forward Neural Networks',
      'Awake Speech OSA Screening',
      'Multi-Channel BSS (FICA / KICA / PCA)',
      'Pediatric OSA EEG Analysis',
    ],
    bulletPoints: [
      'Whole-night non-contact snoring detection and AHI severity estimation (SLEEP, 2012; PLOS ONE, 2013)',
      'Sleep-wake and macro-sleep stage classification from breathing acoustics (PLOS ONE, 2015; Scientific Reports, 2018)',
      'OSA diagnosis from awake speech signals (IEEE TBME, 2011; IEEE JSTSP, 2020)',
      'Multi-channel audio source separation of sleeping partner sounds (Physiological Measurement, 2021)',
    ],
    fullDescription: [
      'Obstructive Sleep Apnea (OSA) involves repeated partial or complete collapse of the upper airways during sleep, quantified clinically by the Apnea-Hypopnea Index (AHI) during polysomnography (PSG). Because the upper airway functions as a variable acoustic filter, narrowing and tissue vibration produce distinct acoustic signatures in both nocturnal snoring/breathing sounds and awake speech.',
      'For OSA diagnosis and severity estimation, Ben-Israel, Tarasiuk, and Zigel (SLEEP, 2012) recorded snore sounds with a directional condenser microphone placed 1 m above the bed across 90 adults referred for PSG (60 train/test, 30 blind validation; age 53 ± 13 years, BMI 31 ± 5 kg/m²), extracting intra-snore and inter-snore acoustic features that correlated with PSG-measured AHI at r² = 0.81. Dafna, Tarasiuk, and Zigel (PLOS ONE, 2013) introduced automated whole-night snoring event detection, while Goldshtein et al. (IEEE TBME, 2011) and Simply, Dafna, and Zigel (IEEE JSTSP, 2020) demonstrated OSA detection from speech signals recorded while subjects are awake. In pediatric OSA, Ben-Israel et al. (European Respiratory Journal, 2011) quantified slow-wave EEG activity improvements following adenotonsillectomy.',
      'For sleep architecture assessment, Dafna, Tarasiuk, and Zigel (PLOS ONE, 2015) developed sleep-wake classification using breathing sound periodicity and snore-likelihood scores (SLS), followed by macro-sleep stage estimation (Wake, REM, non-REM) using an ensemble of one-layer feedforward neural network classifiers evaluated on 250 patients undergoing PSG (Scientific Reports, 2018), achieving 87% epoch-by-epoch agreement (Cohen\'s κ = 0.7) on standard 30-second epochs.',
      'To enable home-based acoustic monitoring in shared bedrooms, Shabtai and Zigel (J. Acoust. Soc. Am., 2017) studied spatial acoustic radiation of respiratory sounds, and Mordoh and Zigel (Physiological Measurement, 2021) evaluated microphone-array blind source separation (Fast ICA, Kurtosis ICA, and PCA) with acoustic delay compensation to separate a target subject\'s breathing and snoring from an adjacent sleeping partner (~1 m distance).',
    ],
    keyOutcomes: [
      'Macro-sleep staging agreement of 87% (Cohen\'s κ = 0.7) vs. PSG across 250 patients (Scientific Reports, 2018)',
      'Whole-night snore-based AHI estimation correlated with PSG AHI at r² = 0.81 across 90 subjects (SLEEP, 2012)',
      'Multi-channel partner sound separation (FICA, KICA, PCA) & awake-speech OSA screening (IEEE JSTSP, 2020; Phys. Meas., 2021)',
    ],
    collaborators: 'Sleep-Wake Disorders Unit, Soroka University Medical Center (Prof. Ariel Tarasiuk)',
    signalTypes: ['Non-Contact Nocturnal Audio', 'Awake Speech Signals', 'Multi-Channel Microphone Arrays', 'Polysomnography & EEG'],
    algorithms: [
      'Feed-Forward Neural Networks',
      'Snore-Likelihood Scoring (SLS)',
      'Acoustic Upper-Airway & Spectral Modeling',
      'Fast ICA (FICA), Kurtosis ICA (KICA) & PCA',
    ],
    patent: 'US Patent 9,844,336 (2017): Apparatus and method for diagnosing obstructive sleep apnea (Zigel, Tarasiuk & Ben-Israel).',
    citation:
      'Dafna, E., Tarasiuk, A., & Zigel, Y. (2018). Sleep Staging using Nocturnal Sound Analysis. Scientific Reports, 8, 13474. DOI: 10.1038/s41598-018-31748-0; Dafna et al. (2015), PLOS ONE, 10(2), e0117382; Ben-Israel et al. (2012), SLEEP, 35(9); Mordoh & Zigel (2021), Phys. Meas., 42(6).',
  },
  {
    id: 'breast-cancer-dbt',
    index: '03',
    title: 'Breast Cancer Detection in Digital Breast Tomosynthesis',
    category: 'Medical Imaging',
    categorySlug: 'imaging',
    shortSummary:
      'Computer-aided detection of breast lesions in 3D Digital Breast Tomosynthesis (DBT) volumes using Swin Vision Transformers with cross-slice feature aggregation and Grad-CAM interpretability.',
    challenge:
      'Digital Breast Tomosynthesis (DBT) reconstructs quasi-3D breast volumes that reduce overlapping fibroglandular tissue compared to 2D mammography. However, interpreting dozens of high-resolution slices per scan increases radiologist reading workload, and standard 2D convolutional classifiers do not inherently aggregate contextual evidence across adjacent volumetric slices.',
    approach:
      'We developed a transfer-learning Computer-Aided Detection (CAD) framework (Kassis, Lederman, Ben-Arie, Giladi Rosenthal, Shelef & Zigel, Scientific Reports, 2024) that extracts 2D slice representations using Vision Transformer architectures (Swin Transformer, vanilla ViT) and ResNet101, followed by post-processing across neighboring slices to classify the entire 3D DBT volume. We also evaluated the Mean Teacher semi-supervised algorithm on labeled and unlabeled slices (which showed no significant improvement over the supervised approach) and used Grad-CAM attention maps for visual localization.',
    clinicalImpact:
      'Trained and validated on 3,831 DBT scans and evaluated on an independent test set of 685 scans, the Swin Transformer at 384 × 384 resolution achieved an AUC of 0.934 ± 0.026, outperforming ResNet101 (AUC = 0.82) and vanilla ViT (AUC = 0.84), with statistically significant gain over 224 × 224 resolution (p = 0.0003).',
    heroMetric: {
      value: '0.934 ± 0.026',
      label: 'Test Set AUC (685 DBT Scans)',
      detail:
        'Swin Vision Transformer at 384 × 384 resolution outperformed ResNet101 (0.82) and vanilla ViT (0.84) across 4,516 total DBT scans (p = 0.0003 vs. 224 × 224).',
    },
    figureCaption:
      'Fig. 4 — Grad-CAM attention heatmaps of the Swin Transformer localizing malignant breast lesions across Digital Breast Tomosynthesis (DBT) slices.',
    figureSource:
      'Kassis, Lederman, Ben-Arie, Rosenthal, Shelef & Zigel, Scientific Reports 14, 22149 (2024) • DOI: 10.1038/s41598-024-72707-2',
    protocol: {
      cohort: '4,516 clinical DBT scans (3,831 training/validation scans; 685 independent test scans)',
      referenceStandard: 'Radiologist-annotated DBT slices and histopathology-confirmed clinical outcomes',
      acquisition: '3D Digital Breast Tomosynthesis (DBT) reconstructed slices at 224×224, 384×384, and 1024×1024',
      clinicalPartner: 'Department of Radiology, Soroka University Medical Center (Dr. Gal Ben-Arie, Prof. Ilan Shelef) & Dr. Dror Lederman',
    },
    techStack: [
      '3D Digital Breast Tomosynthesis (DBT)',
      'Swin Vision Transformer',
      'Neighboring-Slice Post-Processing',
      'Mean Teacher Semi-Supervised Learning',
      'Grad-CAM Attention Mapping',
    ],
    bulletPoints: [
      'Swin Vision Transformer CAD for 3D Digital Breast Tomosynthesis (Scientific Reports, 2024)',
      'Neighboring-slice volumetric aggregation and input resolution sensitivity analysis',
      'Local and global mammographic feature asymmetry analysis (Medical Physics, 2018)',
    ],
    fullDescription: [
      'Digital Breast Tomosynthesis (DBT) improves lesion visibility relative to conventional 2D mammography by acquiring multiple low-dose projections and reconstructing thin slices through the breast volume. Prior work in the laboratory investigated local and global mammographic feature asymmetry for computer-aided detection (Kelder, Lederman, Zheng & Zigel, Medical Physics, 2018) and CNN-based mass detection with transfer learning (Yemini, Zigel & Lederman, IEEE ICSEE, 2018).',
      'In our DBT study (Kassis, Lederman, Ben-Arie, Rosenthal, Shelef & Zigel, Scientific Reports, 2024), we developed a CAD pipeline in which a deep neural network extracts slice-level attributes from 2D DBT slices, followed by post-processing that integrates predictions from neighboring slices to classify the full 3D scan.',
      'Models were trained and validated using transfer learning on 3,831 DBT scans and evaluated on an independent test set of 685 scans. The Swin Transformer at 384 × 384 input resolution achieved an AUC of 0.934 ± 0.026, outperforming ResNet101 (224 × 224, AUC = 0.82), vanilla Vision Transformer (224 × 224, AUC = 0.84), Swin at 224 × 224 (AUC = 0.88), and Swin at 1024 × 1024 (AUC = 0.91). Increasing resolution from 224 × 224 to 384 × 384 yielded a statistically significant improvement (p = 0.0003).',
      'Subgroup evaluations across lesion types, lesion sizes, and patient age groups showed consistent diagnostic performance, and Grad-CAM attention visualizations localized the tissue regions prioritized by the model during classification.',
    ],
    keyOutcomes: [
      'Swin Transformer (384 × 384) achieved AUC = 0.934 ± 0.026 on 685 independent test DBT scans',
      'Statistically significant AUC gain increasing input resolution from 224 × 224 to 384 × 384 (p = 0.0003)',
      'Grad-CAM interpretability maps highlighting malignant lesion localization and error-mode analysis',
    ],
    collaborators: 'Soroka University Medical Center Radiology (Dr. Gal Ben-Arie, Prof. Ilan Shelef) & Dr. Dror Lederman',
    signalTypes: ['3D Digital Breast Tomosynthesis (DBT) Slices', 'Digital Mammography'],
    algorithms: [
      'Swin Vision Transformer',
      'Vanilla Vision Transformer (ViT) & ResNet101',
      'Neighboring-Slice Volumetric Aggregation',
      'Mean Teacher Semi-Supervised Learning & Grad-CAM',
    ],
    citation:
      'Kassis, I., Lederman, D., Ben-Arie, G., Rosenthal, M.G., Shelef, I., & Zigel, Y. (2024). Detection of breast cancer in digital breast tomosynthesis with vision transformers. Scientific Reports, 14, 22149. DOI: 10.1038/s41598-024-72707-2; Kelder et al. (2018), Medical Physics, 45(4), 1459–1470.',
  },
  {
    id: 'heart-ecg',
    index: '04',
    title: 'Heart Research: Atrial Electrical Activity & Arrhythmia Classification in ECG',
    category: 'Cardiac Electrophysiology',
    categorySlug: 'cardiac',
    shortSummary:
      'Non-invasive extraction of concealed atrial electrical activity (P-waves) from 12-lead surface ECG signals via linear combination filtering, automated supraventricular tachycardia classification, and atrial refractoriness assessment.',
    challenge:
      'In supraventricular tachycardias (SVTs)—including AVNRT, AVRT, atrial flutter, and atrial fibrillation—low-amplitude atrial electrical activity (AEA / P-waves) is frequently obscured by overlapping high-amplitude ventricular QRS complexes or T-waves on standard surface ECGs. Definitive rhythm identification often requires invasive electrophysiological studies.',
    approach:
      'In collaboration with Prof. Amos Katz and Dr. Yoram Etzion, we developed linear-combination algorithms across the 12-lead surface ECG (using Maximum Energy Ratio optimization and a synthetic atrial activity reference signal) to suppress ventricular components and isolate concealed atrial waves (Perlman, Katz, Weissman, Amit & Zigel, IEEE TBME, 2014). We integrated this atrial-wave detector into a clinically based decision-tree scheme for automated SVT classification (IEEE JBHI, 2016) and designed a surface ECG algorithm to measure atrial effective refractory period (AERP) during S1–S2 pacing in rodent models (Cardiovasc. Eng. Technol., 2011).',
    clinicalImpact:
      'Evaluated on 63 patients across 8 arrhythmia types, linear-combination AEA extraction achieved 92.21% average sensitivity and 92.08% average precision (IEEE TBME, 2014). Evaluated on 68 patients (26 design, 42 validation), the automated SVT decision-tree classifier achieved 93.29% average accuracy, 95.80% average specificity, and 83.21% average sensitivity (IEEE JBHI, 2016). The P-wave detection method was granted US Patent 8,750,973.',
    heroMetric: {
      value: '93.29% Acc.',
      label: '12-Lead SVT Classification (n = 68)',
      detail:
        'Automated clinically based decision-tree SVT classification achieved 93.29% accuracy, 95.80% specificity, and 83.21% sensitivity (IEEE JBHI, 2016); hidden atrial wave extraction achieved 92.21% sensitivity and 92.08% precision across 63 patients (IEEE TBME, 2014).',
    },
    figureCaption:
      'Fig. — (A) Surface ECG showing an atrial electrical signal superimposed on a ventricular QRS complex during S1–S2 pacing; (B) surface ECG rhythm strip synchronized with the atrial pacing channel.',
    figureSource:
      'Zigel, Mor, Zvi, Tsviling, Gil, Katz & Etzion, Cardiovasc. Eng. Technol. 2(4), 388–398 (2011)',
    protocol: {
      cohort: '63 patients across 8 arrhythmia types (IEEE TBME, 2014); 68 patients for SVT classification (26 design, 42 validation; IEEE JBHI, 2016)',
      referenceStandard: 'Definite clinical diagnosis and invasive electrophysiological (EP) study ground truth',
      acquisition: 'Standard 12-lead surface ECG & programmed S1–S2 atrial pacing channels',
      clinicalPartner: 'Cardiology Department (Prof. Amos Katz) & Cardiac Arrhythmia Research Lab (Dr. Yoram Etzion)',
    },
    techStack: [
      '12-Lead Surface ECG',
      'Linear Combination Filtering',
      'Maximum Energy Ratio (SUMER)',
      'Synthetic AEA Signal Modeling',
      'Clinically Based Decision Tree',
      'Atrial Refractoriness (S1–S2)',
    ],
    bulletPoints: [
      'Concealed atrial electrical activity (AEA) extraction from 12-lead ECG (IEEE TBME, 2014)',
      'Automated supraventricular tachycardia (SVT) classification (IEEE JBHI, 2016)',
      'Surface ECG atrial refractoriness determination in rodent EP studies (Cardiovasc. Eng. Technol., 2011)',
      'ECG compression and Weighted Diagnostic Distortion (WDD) metric (IEEE TBME, 2000)',
    ],
    fullDescription: [
      'Accurate diagnosis of supraventricular arrhythmias depends on identifying the timing and morphology of atrial electrical activity (AEA, or P-waves) relative to ventricular depolarization. On surface ECGs, atrial deflections are often superimposed on QRS complexes or T-waves, limiting non-invasive rhythm differentiation.',
      'Perlman, Katz, Weissman, Amit, and Zigel (IEEE Trans. on Biomedical Engineering, 2014) introduced a semiautomatic 12-lead linear-combination method using two variations—maximum energy ratio optimization and a synthetic atrial activity reference signal—to suppress ventricular activity and detect concealed atrial waves. Evaluated on 63 patients (9 training, 54 validation) presenting 8 arrhythmia types, the method achieved 92.21% average sensitivity and 92.08% average precision relative to definite diagnosis. Related P-wave detection methodology was granted US Patent 8,750,973 (Katz, Weissman & Zigel, 2014).',
      'Building on this detector, Perlman, Katz, Amit, and Zigel (IEEE Journal of Biomedical and Health Informatics, 2016) embedded automated hidden AEA detection into a clinically oriented decision-tree framework to classify atrial fibrillation, atrial flutter, AVNRT, AVRT, and sinus rhythm. Evaluated on 68 patients (26 design, 42 validation), the classifier achieved 93.29% average accuracy (95% CI: 92.13–94.28%), 95.80% average specificity (95% CI: 94.73–96.67%), and 83.21% average sensitivity (95% CI: 79.33–86.49%).',
      'In translational electrophysiology with Dr. Yoram Etzion (Zigel, Mor, Zvi, Tsviling, Gil, Katz & Etzion, Cardiovascular Engineering and Technology, 2011), we developed a surface ECG-based algorithm to determine atrial refractoriness during S1–S2 pacing in rodents without intracardiac sensing electrodes. Foundational lab work also established the Weighted Diagnostic Distortion (WDD) metric and analysis-by-synthesis ECG compression (Zigel, Cohen & Katz, IEEE TBME, 2000).',
    ],
    keyOutcomes: [
      'Hidden atrial electrical activity detection (n = 63, 8 arrhythmia types): 92.21% sensitivity and 92.08% precision (IEEE TBME, 2014)',
      'Automated 12-lead SVT classification (n = 68): 93.29% accuracy, 95.80% specificity, and 83.21% sensitivity (IEEE JBHI, 2016)',
      'US Patent 8,750,973 (2014) for surface ECG P-wave detection and atrial signal separation',
    ],
    collaborators: 'Prof. Amos Katz (Cardiology) & Dr. Yoram Etzion (Cardiac Arrhythmia Research Lab, BGU / Soroka)',
    signalTypes: ['12-Lead Clinical Surface ECG', 'Electrophysiological Pacing ECG (S1–S2)'],
    algorithms: [
      '12-Lead Linear Combination Filtering',
      'Synthetic Atrial Activity Modeling',
      'Clinically Based Decision-Tree Classifier',
      'Analysis-by-Synthesis & WDD Metric',
    ],
    patent: 'US Patent 8,750,973 (2014): Method and System for Detecting P-waves in the Surface ECG Signal (Katz, Weissman & Zigel).',
    citation:
      'Perlman, O., Katz, A., Amit, G., & Zigel, Y. (2016). Supraventricular Tachycardia Classification in the 12-Lead ECG using Atrial Waves Detection and a Clinically Based Tree Scheme. IEEE JBHI, 20(6), 1513–1520; Perlman et al. (2014), IEEE TBME; Zigel et al. (2011), Cardiovasc. Eng. Technol., 2(4), 388–398.',
  },
  {
    id: 'respiratory-cough',
    index: '05',
    title: 'Respiratory & Cough Acoustic Diagnostics',
    category: 'Respiratory Acoustics',
    categorySlug: 'respiratory',
    shortSummary:
      'Non-contact and mobile acoustic signal processing for automated cough event detection, nocturnal cough monitoring, privacy-preserving ambulatory tracking, and viral respiratory infection screening.',
    challenge:
      'Cough frequency and acoustic characteristics are clinically informative indicators across chronic and acute respiratory conditions—including asthma, COPD, obstructive sleep apnea, and viral respiratory infections. However, manual cough counting is impractical for multi-hour recordings, wearable microphones can disrupt sleep or raise speech-privacy concerns, and crowd-sourced mobile recordings contain substantial environmental noise.',
    approach:
      'Our lab develops end-to-end acoustic pipelines for both non-contact bedside and mobile respiratory monitoring. For nocturnal monitoring (Eni, Mordoh & Zigel, PLOS ONE, 2022), a 34-dimensional acoustic feature vector and Deep Neural Network (DNN) separate cough events from snoring, breathing, and room noise. For mobile respiratory/COVID-19 screening (Iakoby & Zigel, IEEE EMBC, 2021–2022), a two-stage YAMNet segmentation and Recurrent CNN (RCNN) pipeline isolates coughs from raw smartphone audio and classifies respiratory infection signatures. Complementary work developed speech-obfuscation algorithms to protect patient privacy during 24-hour ambulatory cough monitoring (Taylor, Keane & Zigel, IEEE JSTSP, 2022) and audio-based assessment of inhaler technique (Scientific Reports, 2018).',
    clinicalImpact:
      'In whole-night polysomnography audio from 89 subjects (PLOS ONE, 2022), the DNN nocturnal cough detector achieved 99.8% accuracy, 86.1% sensitivity, 99.9% specificity, and 78.4% PPV. On 664 mobile participant recordings, YAMNet cough segmentation achieved 98.2% AUC (92.5% UAR) and RCNN viral respiratory classification achieved 77.4% AUC (71.7% UAR).',
    heroMetric: {
      value: '99.8% Acc.',
      label: 'Nocturnal Cough Detection (n = 89)',
      detail:
        'DNN non-contact nocturnal cough detection achieved 86.1% sensitivity, 99.9% specificity, and 78.4% PPV (PLOS ONE, 2022); mobile YAMNet cough segmentation reached 98.2% AUC (n = 664).',
    },
    figureCaption:
      'Fig. 1 — Time-domain waveforms (a, b) and time-frequency spectrograms (c, d; 0–8 kHz) of representative two-phase and three-phase human cough acoustic events recorded using a non-contact microphone.',
    figureSource:
      'Eni, Mordoh & Zigel, PLOS ONE 17(1), e0262240 (2022) • DOI: 10.1371/journal.pone.0262240',
    protocol: {
      cohort: '89 subjects in whole-night PSG sleep lab recordings (PLOS ONE, 2022); 664 participants in mobile cough cohort',
      referenceStandard: 'Manually annotated cough, snore, and noise acoustic events; clinical PSG & PCR-confirmed labels',
      acquisition: 'Non-contact ambient bedside microphone, 24-hour ambulatory audio, & mobile phone recordings',
      clinicalPartner: 'Soroka University Medical Center & Trinity College Dublin (Prof. Richard Reilly)',
    },
    techStack: [
      'Non-Contact Ambient Audio',
      '34-Feature Acoustic Vector & DNN',
      'YAMNet Cough Segmentation',
      'Recurrent CNN (RCNN)',
      'Speech Obfuscation Privacy Filter',
      'Inhaler Audio Classification',
    ],
    bulletPoints: [
      'Non-contact nocturnal cough detection and sleep-stage correlation (PLOS ONE, 2022)',
      'Mobile cough segmentation (YAMNet) and viral respiratory / COVID-19 classification (IEEE EMBC, 2021–2022)',
      'Speech obfuscation for data privacy in 24-hour ambulatory cough monitoring (IEEE JSTSP, 2022)',
      'Audio-based assessment of patient inhaler adherence and technique (Scientific Reports, 2018; Chest, 2017)',
    ],
    fullDescription: [
      'Objective monitoring of cough and respiratory sounds supports diagnosis, disease progression tracking, and treatment evaluation in asthma, COPD, sleep-disordered breathing, and acute viral respiratory infections. Earlier clinical work with pediatric pulmonology examined diurnal and seasonal cough variation in healthy subjects (Zigel et al., Journal of Asthma, 2015) and audio-based classification of patient inhaler technique (Taylor, Zigel et al., Scientific Reports, 2018; Chest, 2017).',
      'In a whole-night clinical study of 89 subjects undergoing polysomnography (Eni, Mordoh & Zigel, PLOS ONE, 2022), we evaluated Gaussian Mixture Model (GMM) and Deep Neural Network (DNN) classifiers using a 34-dimensional acoustic feature vector to detect nocturnal coughs from a non-contact microphone amid snoring and room noise. The DNN achieved 99.8% accuracy, 86.1% sensitivity, 99.9% specificity, and 78.4% positive predictive value (PPV). Coughs occurred significantly more frequently during wakefulness than sleep (p < 0.0001), less frequently in deep sleep (p < 0.0001), and correlated positively with BMI (R = 0.232, p < 0.05) and OSA severity in men (R = 0.278, p < 0.05).',
      'For remote mobile respiratory screening (Iakoby & Zigel, IEEE EMBC, 2021–2022), we evaluated a two-stage pipeline across 664 participant recordings with strict dataset exclusion criteria. YAMNet-based cough event segmentation achieved 92.5% Unweighted Average Recall (UAR) and 98.2% AUC, while subsequent Recurrent Convolutional Neural Network (RCNN) classification of COVID-19 respiratory signatures achieved 71.7% UAR and 77.4% AUC.',
      'To address privacy in continuous 24-hour ambulatory cough monitoring, Taylor, Keane, and Zigel (IEEE JSTSP, 2022) developed a speech obfuscation system that renders spoken content unintelligible while preserving acoustic cough detection performance.',
    ],
    keyOutcomes: [
      'Nocturnal non-contact DNN cough detection (n = 89): 99.8% accuracy, 86.1% sensitivity, 99.9% specificity, 78.4% PPV (PLOS ONE, 2022)',
      'Mobile cough segmentation (YAMNet, n = 664): 98.2% AUC and 92.5% UAR; RCNN respiratory classification: 77.4% AUC and 71.7% UAR',
      '24-hour ambulatory speech-privacy obfuscation (IEEE JSTSP, 2022) & inhaler technique audio assessment (Scientific Reports, 2018)',
    ],
    collaborators: 'Soroka University Medical Center, Trinity College Dublin (Prof. Richard Reilly), & Clinical Respiratory Partners',
    signalTypes: ['Non-Contact Nocturnal Audio', '24-Hour Ambulatory Audio', 'Mobile Cough Recordings', 'Inhaler Acoustic Signals'],
    algorithms: [
      'Deep Neural Networks (DNN) & Gaussian Mixture Models (GMM)',
      'YAMNet (MobileNet Audio Segmentation)',
      'Recurrent Convolutional Neural Networks (RCNN)',
      'Speech Obfuscation Signal Processing',
    ],
    citation:
      'Eni, M., Mordoh, V., & Zigel, Y. (2022). Cough detection using a non-contact microphone: A nocturnal cough study. PLOS ONE, 17(1), e0262240. DOI: 10.1371/journal.pone.0262240; Taylor, Keane & Zigel (2022), IEEE JSTSP, 16(2); Iakoby & Zigel (2021, 2022), IEEE EMBC.',
  },
];
