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
    'The vision of our research is to advance the development of computer based diagnostic and monitoring systems which offer fully automated analysis. These diagnostic systems can help the physician in making well founded decisions and reduce the subjectivity of manual measurements and decision making process. Automated monitoring systems can save lives in real-time situations in cases such as apneas and cardiac failures.',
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
      'Estimating autism severity from clinical ADOS speech recordings using deep neural networks and identifying crying and screaming distress events via transfer learning.',
    challenge:
      'Autism Spectrum Disorder (ASD) involves difficulties in social communication that are reflected in how children speak, as well as crying and screaming (CS) events that indicate distress and emotional dysregulation. Quantifying these speech characteristics and distress episodes manually from behavioral assessment audio recordings is time-consuming and difficult for clinicians and researchers.',
    approach:
      'For ASD severity estimation (Eni et al., IEEE Access, 2020), we extracted 60 prosodic, acoustic, and conversational features from ADOS speech recordings of 72 Hebrew-speaking children and compared Deep Neural Network (DNN) models against Linear Regression and Support Vector Regression (SVR). For crying and screaming detection (Eni, Dinstein & Zigel, IEEE TCSS, 2026), we trained multilayer perceptron (MLP) classifiers on behavioral assessment audio from 206 children (80% with ASD), comparing transfer-learning embeddings from YAMNet, VGGish, OpenL3, Whisper (tiny, base, small, medium), and Wav2Vec2 alongside the eGeMAPs feature set.',
    clinicalImpact:
      'In ADOS severity estimation (n = 72), a Convolutional Neural Network (CNN) achieved a mean correlation of r = 0.72 and mean RMSE of 4.65 with clinician ADOS scores. In crying and screaming detection (n = 206), integrating Whisper-medium and eGeMAPs probabilities achieved Matthews correlation coefficient (MCC) = 0.56 ± 0.10 on independent test children, with per-child CS segment counts correlating at CCC = 0.79 (r(204) = 0.83) and durations at CCC = 0.81 (r(204) = 0.85) with manual annotations.',
    heroMetric: {
      value: 'r = 0.72',
      label: 'ADOS Severity Estimation (n = 72)',
      detail:
        'CNN achieved r = 0.72 (RMSE = 4.65) in IEEE Access (2020); Whisper-medium + eGeMAPs achieved MCC = 0.56 ± 0.10 and r(204) = 0.85 for CS duration in IEEE TCSS (2026).',
    },
    figureCaption:
      'Fig. — BSPLab automated ADOS audio processing pipeline combining preprocessing, speaker diarization, prosodic/acoustic and conversational feature extraction, echolalia detection, and crying/screaming detection for ASD severity estimation.',
    figureSource:
      'BSPLab schematic overview based on Eni, Dinstein & Zigel, IEEE Access (2020) & IEEE Trans. Comput. Soc. Syst. (2026)',
    protocol: {
      cohort: '72 Hebrew-speaking children in ADOS assessments (IEEE Access, 2020); 206 children, 80% with ASD, in behavioral assessments (IEEE TCSS, 2026)',
      referenceStandard: 'Clinician-administered ADOS severity scores & manually annotated crying/screaming segments',
      acquisition: 'Clinical behavioral assessment and ADOS room audio recordings',
      clinicalPartner: 'Azrieli National Centre for Autism and Neurodevelopment Research (Prof. Ilan Dinstein) & Soroka University Medical Center',
    },
    techStack: [
      'ADOS Clinical Audio',
      'Convolutional Neural Networks (CNN)',
      'Transfer Learning (Whisper-medium, Wav2Vec2, YAMNet)',
      'eGeMAPs Acoustic Features',
      'Multilayer Perceptron (MLP)',
      'Support Vector Regression (SVR)',
    ],
    bulletPoints: [
      'Automated ADOS autism severity estimation using CNN on 60 prosodic, acoustic, and conversational features (IEEE Access, 2020)',
      'Transfer-learning identification of crying and screaming distress events using Whisper-medium and eGeMAPs (IEEE TCSS, 2026)',
      'Comparison of audio embeddings (YAMNet, VGGish, OpenL3, Whisper, Wav2Vec2) on independent test cohorts',
    ],
    fullDescription: [
      'Autism Spectrum Disorder (ASD) is a neurodevelopmental disorder involving difficulties in social communication that are reflected in quantitative characteristics of child speech. In our IEEE Access study (Eni, Dinstein, Ilan, Menashe, Meiri & Zigel, 2020), we extracted 60 prosodic, acoustic, and conversational features from speech recordings of 72 Hebrew-speaking children who completed an Autism Diagnostic Observation Schedule (ADOS) assessment.',
      'Twenty-one of the 60 extracted features correlated significantly with clinician ADOS scores: positive correlations were observed with pitch variability and Zero Crossing Rate (ZCR), whereas negative correlations were observed with the speed and number of vocal responses to the clinician and the overall number of vocalizations. Comparing Deep Neural Network (DNN) architectures against Linear Regression and Support Vector Regression (SVR), a Convolutional Neural Network (CNN) achieved the best performance, predicting ADOS scores with a mean RMSE of 4.65 and a mean correlation of r = 0.72 across sub-samples.',
      'In complementary work on distress and emotional dysregulation (Eni, Dinstein & Zigel, IEEE Transactions on Computational Social Systems, 2026), we developed an automated algorithm to identify and quantify crying and screaming (CS) segments versus speech in behavioral assessment recordings of 206 children (80% with ASD). Multiple multilayer perceptron (MLP) classifiers were evaluated using transfer-learning embeddings from YAMNet, VGGish, OpenL3, Whisper (tiny, base, small, and medium), and Wav2Vec2, as well as the eGeMAPs feature set.',
      'Integrating the classification probabilities of Whisper-medium and eGeMAPs yielded the highest performance on independent test children not seen during training, achieving a Matthews correlation coefficient (MCC) of 0.56 ± 0.10 (a 1.8% improvement over the next best single-embedding model). Per child, algorithm-identified CS segments correlated with manually annotated counts (CCC = 0.79, Pearson\'s r(204) = 0.83) and durations (CCC = 0.81, r(204) = 0.85).',
    ],
    keyOutcomes: [
      'CNN ADOS severity estimation (n = 72): mean correlation r = 0.72, mean RMSE = 4.65; 21/60 features significantly correlated (IEEE Access, 2020)',
      'Crying & screaming detection (n = 206, 80% ASD): Whisper-medium + eGeMAPs achieved MCC = 0.56 ± 0.10 on independent test children (IEEE TCSS, 2026)',
      'Per-child CS segment count (CCC = 0.79, r(204) = 0.83) and duration (CCC = 0.81, r(204) = 0.85) aligned closely with manual annotations',
    ],
    collaborators: 'Azrieli National Centre for Autism and Neurodevelopment Research (Prof. Ilan Dinstein) & Soroka University Medical Center',
    signalTypes: ['Clinical ADOS Speech Recordings', 'Behavioral Assessment Audio Recordings'],
    algorithms: [
      'Convolutional Neural Networks (CNN) & SVR',
      'Multilayer Perceptron (MLP) Transfer Learning',
      'Whisper-medium, Wav2Vec2, YAMNet, VGGish & OpenL3 Embeddings',
      'eGeMAPs & Prosodic/Conversational Feature Extraction',
    ],
    citation:
      'Eni, M., Dinstein, I., Ilan, M., Menashe, I., Meiri, G., & Zigel, Y. (2020). Estimating Autism Severity in Young Children from Speech Signals Using a Deep Neural Network. IEEE Access, 8, 139489–139500 (Special Section on Emerging Deep Learning Theories and Methods for Biomedical Engineering). DOI: 10.1109/ACCESS.2020.3012532; Eni, M., Dinstein, I., & Zigel, Y. (2026). Identifying Crying and Screaming in Audio Recordings of Autistic Children Using Transfer Learning. IEEE Transactions on Computational Social Systems, 13(6), 7875–7887. DOI: 10.1109/TCSS.2026.3678782.',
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
      'In collaboration with the Sleep-Wake Disorders Unit at Soroka University Medical Center, our lab models the upper airway as an acoustic filter and analyzes whole-night non-contact microphone recordings (as well as awake speech signals). We developed algorithms for automated snoring event detection, Apnea-Hypopnea Index (AHI) estimation, sleep-wake and macro-sleep stage classification via feed-forward neural networks, pediatric OSA EEG slow-wave analysis, and dual-microphone source separation (DUET, ICA, PCA, and beamforming) evaluated in computer simulations to isolate a target sleeper\'s breathing and snoring from an adjacent bed partner.',
    clinicalImpact:
      'Validated against synchronized hospital PSG, nocturnal sound analysis achieved 87% epoch-by-epoch agreement (Cohen\'s κ = 0.7) for macro-sleep staging across 250 patients (Scientific Reports, 2018), while whole-night snore-based AHI estimation correlated with PSG AHI at r² = 0.81 across 90 subjects (SLEEP, 2012).',
    heroMetric: {
      value: '87% / κ = 0.7',
      label: 'PSG Macro-Sleep Stage Agreement (n = 250)',
      detail:
        'Epoch-by-epoch agreement on 30-second segments using non-contact nocturnal audio (Scientific Reports, 2018); snore-based AHI estimation achieved r² = 0.81 vs. PSG across 90 subjects (SLEEP, 2012).',
    },
    figureCaption:
      'Fig. 4 — Whole-night clinical PSG hypnogram (A) aligned with non-contact nocturnal acoustic energy (B), snore-likelihood score (SLS) distribution (C), and audio signal autocorrelation over time (D) over a ~450-minute sleep recording.',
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
      'Dual-Microphone Source Separation (DUET / ICA / PCA)',
      'Pediatric OSA EEG Analysis',
    ],
    bulletPoints: [
      'Whole-night non-contact snoring detection and AHI severity estimation (SLEEP, 2012; PLOS ONE, 2013)',
      'Sleep-wake and macro-sleep stage classification from breathing acoustics (PLOS ONE, 2015; Scientific Reports, 2018)',
      'OSA diagnosis from awake speech signals (IEEE TBME, 2011; IEEE JSTSP, 2020)',
      'Simulated audio source separation of sleeping partner sounds using DUET, ICA, PCA, and beamforming (Physiological Measurement, 2021)',
    ],
    fullDescription: [
      'Obstructive Sleep Apnea (OSA) involves repeated partial or complete collapse of the upper airways during sleep, quantified clinically by the Apnea-Hypopnea Index (AHI) during polysomnography (PSG). Because the upper airway functions as a variable acoustic filter, narrowing and tissue vibration produce distinct acoustic signatures in both nocturnal snoring/breathing sounds and awake speech.',
      'For OSA diagnosis and severity estimation, Ben-Israel, Tarasiuk, and Zigel (SLEEP, 2012) recorded snore sounds with a directional condenser microphone placed 1 m above the bed across 90 adults referred for PSG (60 train/test, 30 blind validation; age 53 ± 13 years, BMI 31 ± 5 kg/m²), extracting intra-snore and inter-snore acoustic features that correlated with PSG-measured AHI at r² = 0.81. Dafna, Tarasiuk, and Zigel (PLOS ONE, 2013) introduced automated whole-night snoring event detection, while Goldshtein et al. (IEEE TBME, 2011) and Simply, Dafna, and Zigel (IEEE JSTSP, 2020) demonstrated OSA detection from speech signals recorded while subjects are awake. In pediatric OSA, Ben-Israel et al. (European Respiratory Journal, 2011) quantified slow-wave EEG activity improvements following adenotonsillectomy.',
      'For sleep architecture assessment, Dafna, Tarasiuk, and Zigel (PLOS ONE, 2015) developed sleep-wake classification using breathing sound periodicity and snore-likelihood scores (SLS), followed by macro-sleep stage estimation (Wake, REM, non-REM) using an ensemble of one-layer feedforward neural network classifiers evaluated on 250 patients undergoing PSG (Scientific Reports, 2018), achieving 87% epoch-by-epoch agreement (Cohen\'s κ = 0.7) on standard 30-second epochs.',
      'To enable home-based acoustic monitoring in shared bedrooms, Shabtai and Zigel (J. Acoust. Soc. Am., 2017) studied spatial acoustic radiation of respiratory sounds, and Mordoh and Zigel (Physiological Measurement, 2021) conducted a computer simulation study using mixed signals derived from genuine nocturnal recordings of 110 subjects to compare time-domain blind source separation (PCA and ICA), time-frequency separation (Degenerate Un-mixing Estimation Technique, DUET), and beamforming for reducing sleeping partner sounds; using two microphones, DUET outperformed the other methods across all evaluated metrics (mean SIR = 12.831 dB vs. 4.452 dB for PCA, 3.388 dB for ICA, and -0.304 dB for beamforming at 0.15 s reverberation time and 0 dB SNR).',
    ],
    keyOutcomes: [
      'Macro-sleep staging agreement of 87% (Cohen\'s κ = 0.7) vs. PSG across 250 patients (Scientific Reports, 2018)',
      'Whole-night snore-based AHI estimation correlated with PSG AHI at r² = 0.81 across 90 subjects (SLEEP, 2012)',
      'Simulated partner sound separation with DUET (mean SIR = 12.831 dB, n = 110; Phys. Meas., 2021) & awake-speech OSA screening (IEEE JSTSP, 2020)',
    ],
    collaborators: 'Sleep-Wake Disorders Unit, Soroka University Medical Center (Prof. Ariel Tarasiuk)',
    signalTypes: ['Non-Contact Nocturnal Audio', 'Awake Speech Signals', 'Multi-Channel Microphone Arrays', 'Polysomnography & EEG'],
    algorithms: [
      'Feed-Forward Neural Networks',
      'Snore-Likelihood Scoring (SLS)',
      'Acoustic Upper-Airway & Spectral Modeling',
      'DUET, ICA, PCA & Beamforming Source Separation',
    ],
    patent: 'US Patent 9,844,336 (2017): Apparatus and method for diagnosing obstructive sleep apnea (Zigel, Tarasiuk & Ben-Israel).',
    citation:
      'Dafna, E., Tarasiuk, A., & Zigel, Y. (2018). Sleep Staging using Nocturnal Sound Analysis. Scientific Reports, 8, 13474. DOI: 10.1038/s41598-018-31748-0; Dafna et al. (2015), PLOS ONE, 10(2), e0117382; Ben-Israel et al. (2012), SLEEP, 35(9); Mordoh & Zigel (2021), Phys. Meas., 42(6).',
  },
  {
    id: 'breast-cancer-dbt',
    index: '03',
    title: 'Detection of Breast Cancer in Digital Breast Tomosynthesis with Vision Transformers',
    category: 'Medical Imaging',
    categorySlug: 'imaging',
    shortSummary:
      'Transfer-learning Computer-Aided Detection (CAD) for 3D Digital Breast Tomosynthesis (DBT) using Swin Vision Transformers, neighboring-slice post-processing, and attention-based visual interpretability.',
    challenge:
      'Digital Breast Tomosynthesis (DBT) provides three-dimensional visualization that enhances lesion discernibility and reduces tissue overlap compared to conventional two-dimensional mammography. However, classifying full 3D DBT scans requires extracting fine-grained attributes from individual 2D slices while integrating contextual information across neighboring slices.',
    approach:
      'In Kassis, Lederman, Ben-Arie, Giladi Rosenthal, Shelef, and Zigel (Scientific Reports, 2024), we developed a transfer-learning CAD framework that extracts 2D slice features using deep architectures (Swin Transformer, vanilla Vision Transformer, and ResNet101), followed by post-processing across neighboring slices to categorize the entire 3D scan. We evaluated input resolutions (224 × 224, 384 × 384, and 1024 × 1024), tested the semi-supervised Mean Teacher algorithm on labeled and unlabeled DBT slices, and integrated attention visualizations (Grad-CAM) to highlight prioritized regions.',
    clinicalImpact:
      'Trained and validated on 3,831 DBT scans and evaluated on 685 independent test scans, the Swin Transformer at 384 × 384 resolution outperformed ResNet101 and vanilla ViT, achieving a case-based AUC of 0.934 ± 0.026 (scan-based AUC = 0.880 ± 0.028). Increasing input resolution from 224 × 224 to 384 × 384 significantly improved performance (p = 0.0003), while performance remained consistent across lesion types, lesion sizes, and patient ages.',
    heroMetric: {
      value: '0.934 ± 0.026',
      label: 'Case-Based Test AUC (685 DBT Scans)',
      detail:
        'Swin Vision Transformer at 384 × 384 resolution achieved case-based AUC = 0.934 ± 0.026 (scan-based AUC = 0.880 ± 0.028), outperforming ResNet101 (0.824 ± 0.047) and vanilla ViT (0.836 ± 0.044) across 4,516 total DBT scans (p = 0.0003 vs. 224 × 224).',
    },
    figureCaption:
      'Fig. 4 — Grad-CAM heatmaps generated from the last attention layer of the Swin Transformer, highlighting salient regions prioritized during inference across Digital Breast Tomosynthesis (DBT) slices.',
    figureSource:
      'Kassis, Lederman, Ben-Arie, Giladi Rosenthal, Shelef & Zigel, Scientific Reports 14, 22149 (2024) • DOI: 10.1038/s41598-024-72707-2',
    protocol: {
      cohort: '4,516 clinical DBT scans (3,831 training and validation scans; 685 independent test scans)',
      referenceStandard: 'Radiologist-annotated DBT scans and clinical diagnostic ground truth',
      acquisition: '3D Digital Breast Tomosynthesis (DBT) reconstructed slices evaluated at 224×224, 384×384, and 1024×1024',
      clinicalPartner: 'Department of Radiology, Soroka University Medical Center (Dr. Gal Ben-Arie, Dr. Maia Giladi Rosenthal, Prof. Ilan Shelef) & Dr. Dror Lederman',
    },
    techStack: [
      '3D Digital Breast Tomosynthesis (DBT)',
      'Swin Vision Transformer',
      'Transfer Learning',
      'Neighboring-Slice Post-Processing',
      'Mean Teacher Semi-Supervised Evaluation',
      'Grad-CAM Attention Maps',
    ],
    bulletPoints: [
      'Swin Vision Transformer CAD for 3D DBT achieving case-based AUC = 0.934 ± 0.026 (scan-based AUC = 0.880 ± 0.028) at 384 × 384 resolution (Scientific Reports, 2024)',
      '2D slice attribute extraction combined with neighboring-slice post-processing for 3D volume classification',
      'Resolution sensitivity (p = 0.0003), Mean Teacher semi-supervised evaluation, and Grad-CAM interpretability',
    ],
    fullDescription: [
      'Digital Breast Tomosynthesis (DBT) improves lesion discernibility and reduces tissue overlap relative to 2D mammography through 3D multi-slice breast visualization. In Kassis, Lederman, Ben-Arie, Giladi Rosenthal, Shelef, and Zigel (Scientific Reports 14, 22149, 2024), we proposed a Computer-Aided Detection (CAD) scheme that uses a neural network with transfer learning to extract features from individual 2D DBT slices, followed by post-processing across neighboring slices to classify the entire 3D scan.',
      'The framework was trained and validated on a dataset of 3,831 DBT scans and evaluated on an independent test set of 685 scans. Among the tested architectures, the Swin Transformer at 384 × 384 resolution achieved the highest performance with a case-based AUC of 0.934 ± 0.026 (scan-based AUC = 0.880 ± 0.028), outperforming ResNet101 at 224 × 224 (case-based AUC = 0.824 ± 0.047; scan-based = 0.784 ± 0.037), vanilla Vision Transformer at 224 × 224 (case-based AUC = 0.836 ± 0.044; scan-based = 0.787 ± 0.036), Swin at 224 × 224 (case-based AUC = 0.883 ± 0.038; scan-based = 0.835 ± 0.033), and Swin at 1024 × 1024 (case-based AUC = 0.915 ± 0.033; scan-based = 0.878 ± 0.030).',
      'Increasing input image resolution from 224 × 224 to 384 × 384 preserved diagnostic spatial detail and produced a statistically significant improvement in performance (p = 0.0003). We also evaluated the Mean Teacher semi-supervised algorithm utilizing both labeled and unlabeled DBT slices, which showed no significant improvement over the supervised approach.',
      'Subgroup analyses across lesion types, lesion sizes, and patient ages demonstrated consistent diagnostic performance. Furthermore, integrating attention mechanisms (Grad-CAM) provided visual explanations highlighting the anatomical regions prioritized by the model during assessment.',
    ],
    keyOutcomes: [
      'Swin Transformer (384 × 384) achieved case-based AUC = 0.934 ± 0.026 (scan-based AUC = 0.880 ± 0.028) on 685 independent test DBT scans (3,831 train/validation)',
      'Statistically significant AUC gain from 224 × 224 to 384 × 384 resolution (p = 0.0003); Mean Teacher showed no significant gain over supervised training',
      'Consistent performance across lesion types, sizes, and patient ages with Grad-CAM visual attention localization',
    ],
    collaborators: 'Soroka University Medical Center Radiology (Dr. Gal Ben-Arie, Dr. Maia Giladi Rosenthal, Prof. Ilan Shelef) & Dr. Dror Lederman',
    signalTypes: ['3D Digital Breast Tomosynthesis (DBT) Slices'],
    algorithms: [
      'Swin Vision Transformer',
      'Vanilla Vision Transformer (ViT) & ResNet101',
      'Neighboring-Slice Post-Processing',
      'Mean Teacher Semi-Supervised Learning & Grad-CAM',
    ],
    citation:
      'Kassis, I., Lederman, D., Ben-Arie, G., Giladi Rosenthal, M., Shelef, I., & Zigel, Y. (2024). Detection of breast cancer in digital breast tomosynthesis with vision transformers. Scientific Reports, 14, 22149. DOI: 10.1038/s41598-024-72707-2.',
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
      'Zigel, Mor, Tzvi, Tsviling, Gil, Katz & Etzion, Cardiovasc. Eng. Technol. 2(4), 388–398 (2011)',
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
      'In translational electrophysiology with Dr. Yoram Etzion (Zigel, Mor, Tzvi, Tsviling, Gil, Katz & Etzion, Cardiovascular Engineering and Technology, 2011), we developed a surface ECG-based algorithm to determine atrial refractoriness during S1–S2 pacing in rodents without intracardiac sensing electrodes. Foundational lab work also established the Weighted Diagnostic Distortion (WDD) metric and analysis-by-synthesis ECG compression (Zigel, Cohen & Katz, IEEE TBME, 2000).',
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
      'Perlman, O., Katz, A., Amit, G., & Zigel, Y. (2016). Supraventricular Tachycardia Classification in the 12-Lead ECG using Atrial Waves Detection and a Clinically Based Tree Scheme. IEEE JBHI, 20(6), 1513–1520; Perlman et al. (2014), IEEE TBME, 61(4), 1034–1043; Zigel et al. (2011), Cardiovasc. Eng. Technol., 2(4), 388–398.',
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
      'Our lab develops end-to-end acoustic pipelines for both non-contact bedside and mobile respiratory monitoring. For nocturnal monitoring (Eni, Mordoh & Zigel, PLOS ONE, 2022), a 34-dimensional acoustic feature vector and Deep Neural Network (DNN) separate cough events from snoring, breathing, and room noise. For mobile COVID-19 cough screening (Iakoby & Zigel, IEEE EMBC conference abstracts, 2021–2022), a two-stage YAMNet segmentation and Recurrent CNN (RCNN) pipeline isolates coughs from publicly available mobile recordings and classifies COVID-19 cough signatures. Complementary work developed speech-obfuscation algorithms to protect patient privacy during 24-hour ambulatory cough monitoring (Taylor, Keane & Zigel, IEEE JSTSP, 2022) and audio-based assessment of inhaler technique (Scientific Reports, 2018).',
    clinicalImpact:
      'In whole-night polysomnography audio from 89 subjects (PLOS ONE, 2022), the DNN nocturnal cough detector achieved 99.8% accuracy, 86.1% sensitivity, 99.9% specificity, and 78.4% PPV. On 664 participant recordings from publicly available mobile datasets (IEEE EMBC conference abstracts, 2021–2022), YAMNet cough segmentation achieved 98.2% AUC (92.5% UAR) and RCNN COVID-19 classification achieved 77.4% AUC (71.7% UAR).',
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
      cohort: '89 subjects in whole-night PSG sleep lab recordings (PLOS ONE, 2022); 664 participants from publicly available mobile cough datasets (IEEE EMBC abstracts, 2021–2022)',
      referenceStandard: 'Manually annotated cough, snore, and noise acoustic events; clinical PSG & public dataset COVID-19 status labels',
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
      'Mobile cough segmentation (YAMNet) and COVID-19 classification on public datasets (IEEE EMBC conference abstracts, 2021–2022)',
      'Speech obfuscation for data privacy in 24-hour ambulatory cough monitoring (IEEE JSTSP, 2022)',
      'Audio-based assessment of patient inhaler adherence and technique (Scientific Reports, 2018; Chest, 2017)',
    ],
    fullDescription: [
      'Objective monitoring of cough and respiratory sounds supports diagnosis, disease progression tracking, and treatment evaluation in asthma, COPD, sleep-disordered breathing, and acute viral respiratory infections. Earlier clinical work with pediatric pulmonology examined diurnal and seasonal cough variation in healthy subjects (Zigel et al., Journal of Asthma, 2015) and audio-based classification of patient inhaler technique (Taylor, Zigel et al., Scientific Reports, 2018; Chest, 2017).',
      'In a whole-night clinical study of 89 subjects undergoing polysomnography (Eni, Mordoh & Zigel, PLOS ONE, 2022), we evaluated Gaussian Mixture Model (GMM) and Deep Neural Network (DNN) classifiers using a 34-dimensional acoustic feature vector to detect nocturnal coughs from a non-contact microphone amid snoring and room noise. The DNN achieved 99.8% accuracy, 86.1% sensitivity, 99.9% specificity, and 78.4% positive predictive value (PPV). Coughs occurred significantly more frequently during wakefulness than sleep (p < 0.0001), less frequently in deep sleep (p < 0.0001), and correlated positively with BMI (R = 0.232, p < 0.05) and OSA severity in men (R = 0.278, p < 0.05).',
      'For remote mobile cough screening (Iakoby & Zigel, IEEE EMBC conference abstracts, 2021–2022), we evaluated a two-stage pipeline across 664 participant recordings from publicly available mobile datasets under defined exclusion criteria. YAMNet-based cough event segmentation achieved 92.5% Unweighted Average Recall (UAR) and 98.2% AUC, while subsequent Recurrent Convolutional Neural Network (RCNN) classification of COVID-19 cough signatures achieved 71.7% UAR and 77.4% AUC.',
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
      'Eni, M., Mordoh, V., & Zigel, Y. (2022). Cough detection using a non-contact microphone: A nocturnal cough study. PLOS ONE, 17(1), e0262240. DOI: 10.1371/journal.pone.0262240; Taylor, Keane & Zigel (2022), IEEE JSTSP, 16(2); Iakoby & Zigel (2021, 2022), IEEE EMBC (conference abstracts).',
  },
];
