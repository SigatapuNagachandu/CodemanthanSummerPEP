import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../../services/api.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { Shield, Award, CheckCircle2, Code, FileText, ExternalLink, AlertCircle } from 'lucide-react';

const JudgeDashboard = () => {
  const [searchParams] = useSearchParams();
  const initialSubId = searchParams.get('submissionId');
  const { user, showToast } = useAuth();
  const [submissions, setSubmissions] = useState([]);
  const [selectedSub, setSelectedSub] = useState(null);
  const [loading, setLoading] = useState(true);
  const [scores, setScores] = useState({}); // { [criterionName]: marksAwarded }
  const [feedback, setFeedback] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchSubmissions();
  }, []);

  useEffect(() => {
    if (initialSubId && submissions.length > 0) {
      const found = submissions.find((s) => s._id === initialSubId);
      if (found) handleSelectSubmission(found);
    } else if (submissions.length > 0 && !selectedSub) {
      handleSelectSubmission(submissions[0]);
    }
  }, [submissions, initialSubId]);

  const fetchSubmissions = async () => {
    setLoading(true);
    try {
      const res = await api.get('/submissions');
      if (res.data.success) {
        setSubmissions(res.data.data);
      }
    } catch (error) {
      console.error('Error fetching submissions for judge:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectSubmission = (sub) => {
    setSelectedSub(sub);
    const criteria = sub.hackathon?.judgingCriteria || [
      { name: 'Algorithmic Complexity', maxMarks: 40 },
      { name: 'Innovation & UI/UX', maxMarks: 35 },
      { name: 'Security & Sandbox Integrity', maxMarks: 25 },
    ];
    const initialScores = {};
    criteria.forEach((c) => {
      initialScores[c.name] = Math.round((c.weight || c.maxMarks || 30) * 0.9); // default 90% demo marks
    });
    setScores(initialScores);
    setFeedback('Clean code formatting. Passed all automated proctor sandbox tests with 0 anomalies.');
  };

  const handleScoreChange = (critName, val) => {
    setScores({ ...scores, [critName]: Number(val) });
  };

  const calculateTotal = () => {
    return Object.values(scores).reduce((a, b) => a + b, 0);
  };

  const calculateMaxTotal = () => {
    if (!selectedSub?.hackathon?.judgingCriteria?.length) return 100;
    return selectedSub.hackathon.judgingCriteria.reduce((a, b) => a + (b.weight || b.maxMarks || 30), 0);
  };

  const handleGradeSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSub) return;
    setSubmitting(true);
    try {
      const scoreItems = Object.entries(scores).map(([name, marks]) => {
        const crit = selectedSub.hackathon?.judgingCriteria?.find((c) => c.name === name);
        return {
          criterionName: name,
          marksAwarded: marks,
          maxMarks: crit?.weight || crit?.maxMarks || 30,
        };
      });

      const res = await api.post('/reviews', {
        submissionId: selectedSub._id,
        scoreItems,
        feedback,
      });

      if (res.data.success) {
        showToast('Evaluation recorded! Average score recalculated.', 'success');
        fetchSubmissions();
      }
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to submit review.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-10 px-6 max-w-7xl mx-auto cyber-grid-bg font-mono">
      <div className="pb-6 border-b border-cyber-border mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-wide uppercase">
            PROCTOR & JUDGING DASHBOARD
          </h1>
          <p className="text-xs text-cyber-muted uppercase tracking-wider mt-1">
            EVALUATE SANDBOX SUBMISSIONS, AUDIT PROCTOR LOGS, AND ASSIGN VERIFIED RUBRIC SCORES.
          </p>
        </div>

        <div className="bg-black/60 border border-purple-500/40 px-4 py-2 rounded-lg text-right">
          <div className="text-[10px] text-cyber-muted uppercase">JUDGE AUTHORIZATION</div>
          <div className="text-sm font-black text-purple-400 uppercase flex items-center gap-1.5 mt-0.5">
            <Shield className="w-4 h-4 text-purple-400" /> LEVEL 3 PROCTOR
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-cyber-muted animate-pulse text-sm">
          ⚡ FETCHING UNGRADED SANDBOX PROJECTS...
        </div>
      ) : submissions.length === 0 ? (
        <div className="bg-cyber-card border border-cyber-border p-12 text-center rounded-xl">
          <p className="text-white font-bold text-sm">NO SUBMISSIONS TO EVALUATE</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Submissions Queue */}
          <div className="bg-cyber-card border border-cyber-border p-6 rounded-xl space-y-4">
            <h3 className="text-sm font-bold text-white uppercase pb-3 border-b border-cyber-border/60">
              📋 SUBMISSIONS QUEUE ({submissions.length})
            </h3>

            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
              {submissions.map((sub) => (
                <button
                  key={sub._id}
                  onClick={() => handleSelectSubmission(sub)}
                  className={`w-full text-left p-4 rounded-lg border transition-all ${
                    selectedSub?._id === sub._id
                      ? 'bg-white/10 border-white text-white shadow-lg'
                      : 'bg-[#14141a] border-cyber-border text-cyber-muted hover:border-white/40'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] mb-1">
                    <span className="font-bold uppercase text-cyber-primary truncate max-w-[150px]">
                      {sub.hackathon?.title || 'Hackathon Project'}
                    </span>
                    <span className="bg-black/60 px-1.5 py-0.5 rounded border border-cyber-border">
                      SCORE: {sub.averageScore || 0}
                    </span>
                  </div>
                  <div className="text-sm font-bold uppercase text-white truncate">{sub.projectName}</div>
                  <div className="text-[11px] text-cyber-muted mt-1 truncate">TEAM: {sub.team?.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Grading Scorecard */}
          {selectedSub && (
            <div className="lg:col-span-2 bg-cyber-card border-2 border-white rounded-xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-cyber-border">
                  <div>
                    <span className="text-[10px] text-cyber-primary font-bold uppercase bg-cyber-primary/10 px-2 py-0.5 rounded border border-cyber-primary/30">
                      EVALUATING PROJECT
                    </span>
                    <h2 className="text-2xl font-black text-white uppercase mt-1">
                      {selectedSub.projectName}
                    </h2>
                    <p className="text-xs text-cyber-muted mt-1">
                      TEAM: <span className="text-white font-bold">{selectedSub.team?.name}</span> • HACKATHON: <span className="text-white">{selectedSub.hackathon?.title}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={selectedSub.githubRepo}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 bg-[#1e1e26] border border-cyber-border hover:border-white text-white text-xs font-bold uppercase rounded flex items-center gap-1.5 transition-colors"
                    >
                      <Code className="w-3.5 h-3.5" /> REPOSITORY
                    </a>
                    {selectedSub.liveDemoUrl && (
                      <a
                        href={selectedSub.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 bg-cyber-secondary/20 text-cyber-secondary border border-cyber-secondary/30 hover:bg-cyber-secondary hover:text-black text-xs font-bold uppercase rounded flex items-center gap-1.5 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> DEMO
                      </a>
                    )}
                  </div>
                </div>

                {/* Solution Summary */}
                <div className="my-6 bg-[#121216] p-4 rounded border border-cyber-border text-xs space-y-2">
                  <div className="text-cyber-muted uppercase text-[10px] font-bold">💡 PROBLEM STATEMENT & SOLUTION</div>
                  <p className="text-white leading-relaxed">{selectedSub.problemStatement}</p>
                  <p className="text-cyber-muted leading-relaxed border-t border-cyber-border/40 pt-2">{selectedSub.solution}</p>
                </div>

                {/* Grading Form */}
                <form onSubmit={handleGradeSubmit} className="space-y-6">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center justify-between">
                    <span>⚔️ RUBRIC EVALUATION SCORECARD</span>
                    <span className="text-cyber-primary font-black text-base">
                      TOTAL: {calculateTotal()} / {calculateMaxTotal()}
                    </span>
                  </h3>

                  <div className="space-y-4">
                    {selectedSub.hackathon?.judgingCriteria?.map((crit, idx) => {
                      const max = crit.weight || crit.maxMarks || 30;
                      const currentVal = scores[crit.name] ?? max;
                      return (
                        <div key={idx} className="bg-[#14141a] p-4 rounded border border-cyber-border">
                          <div className="flex items-center justify-between text-xs font-bold mb-2">
                            <span className="text-white uppercase">{crit.name}</span>
                            <span className="text-cyber-primary font-mono font-black">{currentVal} / {max} MARKS</span>
                          </div>
                          <p className="text-[11px] text-cyber-muted mb-3">{crit.description || 'Evaluate according to rubric guidelines.'}</p>
                          <input
                            type="range"
                            min={0}
                            max={max}
                            value={currentVal}
                            onChange={(e) => handleScoreChange(crit.name, e.target.value)}
                            className="w-full accent-cyber-primary cursor-pointer"
                          />
                        </div>
                      );
                    })}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-cyber-muted uppercase mb-2">
                      PROCTOR & JUDGE FEEDBACK
                    </label>
                    <textarea
                      rows={3}
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      placeholder="Enter feedback for team developers..."
                      className="w-full bg-[#14141a] border border-cyber-border rounded p-3 text-xs text-white focus:border-white outline-none font-mono"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 bg-white text-black hover:bg-cyber-primary font-mono font-black text-sm uppercase rounded shadow-2xl transition-all"
                  >
                    {submitting ? 'RECORDING AUDIT SCORE...' : 'SUBMIT VERIFIED GRADE →'}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default JudgeDashboard;
