import React, { useEffect } from 'react';
import { Printer, X, ExternalLink } from 'lucide-react';
import './CVModal.css';

interface CVModalProps {
  open: boolean;
  onClose: () => void;
}

export const CVModal: React.FC<CVModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="cv-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Academic and Engineering Curriculum Vitae"
      onClick={onClose}
    >
      <div className="cv-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cv-toolbar no-print">
          <span className="cv-toolbar-title">ACADEMIC &amp; ENGINEERING CV</span>
          <div className="cv-toolbar-actions">
            <button
              type="button"
              className="cv-btn cv-btn--primary"
              onClick={() => window.print()}
            >
              <Printer size={15} />
              <span>PRINT / SAVE PDF</span>
            </button>
            <button
              type="button"
              className="cv-btn"
              onClick={onClose}
              aria-label="Close CV modal"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <article className="cv-sheet" id="cv-printable-sheet">
          <header className="cv-sheet-header">
            <h1>D. DEVANANDU</h1>
            <p className="cv-contact-line">
              <a href="mailto:ddevanandu003@gmail.com">ddevanandu003@gmail.com</a> | 6300850724 | Chennai, India
            </p>
            <p className="cv-contact-line">
              <a href="https://github.com/Devadn11206" target="_blank" rel="noreferrer">
                github.com/Devadn11206
              </a>{' '}
              |{' '}
              <a href="https://www.linkedin.com/in/ddevanandu003/" target="_blank" rel="noreferrer">
                linkedin.com/in/ddevanandu003
              </a>
            </p>
          </header>

          <section className="cv-section">
            <h2>RESEARCH INTERESTS</h2>
            <p>
              Physics-informed neural networks and numerical methods for nonlinear dispersive PDEs.
              Co-author of two journal papers on PINNs for nonlinear Schrödinger equations. Seeking a
              place in the ICTS Long Term Visiting Students Program (Applied and Computational
              Mathematics) from August 2027.
            </p>
          </section>

          <section className="cv-section">
            <h2>EDUCATION</h2>
            <div className="cv-row">
              <strong>B.E. Computer Science and Engineering (AI &amp; ML), Chennai Institute of Technology, Chennai</strong>
              <span>2024 – 2028</span>
            </div>
            <p className="cv-muted">CGPA: 8.22 (up to 4th semester)</p>
          </section>

          <section className="cv-section">
            <h2>PUBLICATIONS</h2>
            <ul className="cv-list">
              <li>
                A. Muniyappan, <strong>D. Devanandu</strong>, M. Mubeen Tajudeen, Nasser-eddine Tatar,
                Adnène Arbi. &ldquo;Analysis of nonlinear Schrödinger equations with anticubic nonlinearity
                in optical fiber systems via physics informed neural network (PINN).&rdquo;{' '}
                <em>Chaos, Solitons &amp; Fractals</em> (Elsevier, Q1), Vol. 212, Article 119133, 2026.{' '}
                <a href="https://doi.org/10.1016/j.chaos.2026.119133" target="_blank" rel="noreferrer">
                  doi:10.1016/j.chaos.2026.119133 <ExternalLink size={11} className="no-print" />
                </a>
                <div className="cv-subnote">
                  My contribution: PINN implementation (DeepXDE, PyTorch), numerical experiments, error,
                  stability and convergence analysis, and manuscript drafting.
                </div>
              </li>
              <li>
                A. Muniyappan, <strong>D. Devanandu</strong>, M. Mubeen Tajudeen, R. Samidurai, K. Asmiya
                Banu, Kottakkaran Sooppy Nisar. &ldquo;Physics-Informed Neural Networks for Higher-Order
                Nonlinear Schrödinger Equations: Quantitative Analysis of Activation Functions and Wave
                Evolution.&rdquo; <em>Modern Physics Letters B</em> (World Scientific), accepted, 2026.{' '}
                <a href="https://doi.org/10.1142/S021798492650291X" target="_blank" rel="noreferrer">
                  doi:10.1142/S021798492650291X <ExternalLink size={11} className="no-print" />
                </a>
              </li>
            </ul>
          </section>

          <section className="cv-section">
            <h2>RESEARCH EXPERIENCE</h2>
            <div className="cv-row">
              <strong>Undergraduate Researcher, Centre for Nonlinear Systems, Chennai Institute of Technology</strong>
              <span>Feb 2026 – Present</span>
            </div>
            <ul className="cv-list">
              <li>Conducting research in nonlinear systems and scientific machine learning (SciML).</li>
              <li>Exploring numerical methods for nonlinear optical systems and coupled nonlinear Schrödinger equations.</li>
              <li>Working with numerical solvers, including SSFM, FPSM, RK4, DOP853 and FDM.</li>
              <li>Investigating physics-informed neural networks (PINNs) and neural operators for scientific computing.</li>
              <li>Co-authored two research publications in international journals.</li>
            </ul>

            <div className="cv-row">
              <strong>Research Intern, IIIT Sri City</strong>
              <span>Apr 2026 – Present</span>
            </div>
            <ul className="cv-list">
              <li>Researching AI-driven smart city traffic management using SUMO, TraCI, PINNs and multi-agent reinforcement learning.</li>
              <li>Integrating PINNs with RL to predict traffic flow by embedding physical constraints into learning.</li>
              <li>Implemented and benchmarked CoLight, PressLight and IDQN signal-control agents on waiting time, queue length, travel time and throughput.</li>
              <li>Developed congestion prediction and emergency vehicle prioritisation strategies.</li>
            </ul>
          </section>

          <section className="cv-section">
            <h2>SELECTED PROJECTS</h2>
            <p className="cv-proj-title">
              <strong>SciAgent: Scientific Machine Learning and PINN Discovery Platform</strong> (PyTorch, LangGraph, FastAPI, SymPy, React)
            </p>
            <ul className="cv-list">
              <li>Built multi-scale Fourier-feature PINNs for ODEs and PDEs with causal training, residual-based adaptive refinement and AdamW + L-BFGS optimisation.</li>
              <li>Added reference solvers (Crank-Nicolson, split-step Fourier, DOP853) to benchmark PINN solutions.</li>
              <li>Designed a five-stage agent pipeline with a critic and retraining loop.</li>
            </ul>

            <p className="cv-proj-title">
              <strong>FedMedVision: Privacy-Preserving and Explainable Federated Learning</strong> (PyTorch, Flower, Opacus, ConvNeXt-Tiny)
            </p>
            <ul className="cv-list">
              <li>Built a simulated 6-hospital federated learning system for chest X-ray triage with FedBN, FedProto and semi-supervised pseudo-labelling.</li>
              <li>Implemented differential privacy (&epsilon; = 7.82), a trimmed-mean defence against poisoned updates and a SHA-256 audit ledger.</li>
              <li>Evaluated Grad-CAM++ localisation against radiologist bounding boxes and built a Streamlit dashboard.</li>
            </ul>

            <p className="cv-proj-title">
              <strong>AWI: Autonomous Warehouse Robot Navigation</strong> (PyTorch, Gymnasium, Pygame)
            </p>
            <ul className="cv-list">
              <li>Combined A* planning with a Double DQN policy under partial observability, moving workers and wheel slip.</li>
              <li>Reached 96–100% success across five difficulty levels (100 episodes each), with under 0.7 ms per step.</li>
              <li>Added space-time reservation A* to coordinate multiple robots.</li>
            </ul>

            <p className="cv-proj-title">
              <strong>RAGX: Multi-Tenant Retrieval-Augmented Generation Platform</strong> (FastAPI, PostgreSQL, Qdrant, Neo4j, Redis)
            </p>
            <ul className="cv-list">
              <li>Built hybrid vector, lexical and graph retrieval with Reciprocal Rank Fusion, cross-encoder reranking and MMR.</li>
              <li>Enforced tenant isolation: 11/11 security tests passed with zero cross-tenant leaks; 47/47 regression tests passed.</li>
            </ul>
          </section>

          <section className="cv-section">
            <h2>TECHNICAL SKILLS</h2>
            <p><strong>Scientific ML:</strong> PINNs, DeepXDE, SymPy, Fourier-feature networks, causal training, adaptive refinement</p>
            <p><strong>Numerical Methods:</strong> Split-step Fourier (SSFM), Fourier pseudo-spectral (FPSM), RK4, RK4IP, DOP853, Crank–Nicolson, FDM</p>
            <p><strong>Machine Learning:</strong> PyTorch, NumPy, Pandas, Scikit-learn, XGBoost, AdamW, L-BFGS optimisation, TensorFlow</p>
            <p><strong>Deep Learning &amp; Computer Vision:</strong> CNNs, Vision Transformers (ViT), ConvNeXt, U-Net, YOLO, Grad-CAM++, OpenCV</p>
            <p><strong>Generative AI &amp; LLMs:</strong> LLM-based extraction, RAG, GraphRAG, hybrid retrieval, reranking, LangGraph, OCR</p>
            <p><strong>Reinforcement Learning:</strong> Double DQN, Multi-Agent RL (CoLight, PressLight, IDQN), Gymnasium, SUMO, TraCI</p>
            <p><strong>Programming &amp; Tools:</strong> Python, C++, SQL, Git/GitHub, Docker, PyTest, FastAPI, Streamlit</p>
          </section>

          <section className="cv-section">
            <h2>OTHER EXPERIENCE</h2>
            <div className="cv-row">
              <strong>AI/ML Intern, Quapt Technologies Pvt Ltd</strong>
              <span>Oct 2026 – Present</span>
            </div>
            <ul className="cv-list">
              <li>Building document extraction pipelines using OCR and LLMs, with Pydantic validation.</li>
              <li>Evaluating field-level accuracy, precision and recall, and iterating on prompts and preprocessing.</li>
            </ul>
            <div className="cv-row">
              <strong>AI &amp; Machine Learning Intern, Edunet Foundation – Shell Foundation</strong>
              <span>Nov 2025 – Dec 2025</span>
            </div>
            <ul className="cv-list">
              <li>Built a machine learning project on electric vehicles and a RAG-based chatbot.</li>
            </ul>
          </section>

          <section className="cv-section">
            <h2>CERTIFICATIONS</h2>
            <p>
              AWS Cloud Practitioner (Simplilearn) | Introduction to Modern AI (Cisco) | Data Analytics with
              Python (NPTEL) | Introduction to Data Science (Infosys Springboard) | Web Development
              Essentials (IBM)
            </p>
          </section>

          <section className="cv-section">
            <h2>ACHIEVEMENTS</h2>
            <p>
              Hackathon Finalist: CSI Origin&rsquo;26 | India AI Impact Buildathon 2026 (GUVI × HCL) |
              DeveloperWeek New York 2026 | HackFest&rsquo;26
            </p>
          </section>
        </article>
      </div>
    </div>
  );
};
