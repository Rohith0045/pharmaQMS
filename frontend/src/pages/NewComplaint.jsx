import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createComplaint, uploadComplaintDocument } from '../store/complaintSlice';
import { useNavigate } from 'react-router-dom';
import { Upload, Cpu, Sparkles, FileText, CheckCircle, AlertOctagon } from 'lucide-react';

export const NewComplaint = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { aiAnalyzing } = useSelector((state) => state.complaints);

  const [activeTab, setActiveTab] = useState('text');
  const [formData, setFormData] = useState({
    title: '',
    product_name: '',
    product_type: 'FDF',
    dosage_form: '',
    batch_number: '',
    manufacturing_site: 'Site Alpha - Main Plant',
    complainant_name: '',
    defect_category: 'Quality',
    description: ''
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [submitError, setSubmitError] = useState(null);

  const handleSampleClick = (type) => {
    setSubmitError(null);
    if (type === 'critical_sterility') {
      setFormData({
        title: 'Critical Foreign Particulate in Ceftriaxone 1g Injectable Vials',
        product_name: 'Ceftriaxone Sodium 1g Powder for Injection',
        product_type: 'FDF',
        dosage_form: 'Sterile Injectable Powder Vial',
        batch_number: 'CEF-STER-9014',
        manufacturing_site: 'Site Alpha - Sterile Fill Facility (Hyderabad)',
        complainant_name: 'Metro General Health System - Pharmacy Dept',
        defect_category: 'Contamination',
        description: 'Hospital pharmacy reported floating dark particulate matter in 4 reconstituted vials during ISO 5 hood IV preparation. Sterility breach and particulate contamination risk flagged.'
      });
    } else if (type === 'api_oos') {
      setFormData({
        title: 'Incoming QC Assay Out-of-Specification (OOS) - Atorvastatin API',
        product_name: 'Atorvastatin Calcium Bulk API (Micronized)',
        product_type: 'API',
        dosage_form: 'Bulk Powder',
        batch_number: 'ATV-API-7721',
        manufacturing_site: 'Site Beta - API Synthesis Plant (Vizag)',
        complainant_name: 'SynthoPharm Formulations Ltd',
        defect_category: 'Quality',
        description: 'Incoming QA HPLC assay returned 97.1% (specification 98.5% - 101.5%). Impurity C elevated at 0.42% (spec <= 0.15%). Water content high at 4.8%. Material locked in receiving quarantine.'
      });
    } else if (type === 'minor_packaging') {
      setFormData({
        title: 'Alu-Alu Blister Foil Delamination - Paracetamol 650mg Tablets',
        product_name: 'Paracetamol 650mg Tablets',
        product_type: 'FDF',
        dosage_form: 'Tablet',
        batch_number: 'PCM-650-3312',
        manufacturing_site: 'Site Gamma - Solid Oral Plant (Baddi)',
        complainant_name: 'MediQuick Pharmacy Network',
        defect_category: 'Packaging',
        description: 'Retail pharmacy received 12 cartons where Alu-Alu blister foil layers peeled along sealed edges exposing tablets to atmospheric moisture. No tablet degradation observed.'
      });
    }
  };

  const handleSubmitText = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    try {
      const res = await dispatch(createComplaint(formData)).unwrap();
      if (res?.id) {
        navigate(`/complaints/${res.id}`);
      }
    } catch (err) {
      setSubmitError(typeof err === 'string' ? err : 'Failed to submit complaint. Please ensure the backend API is running.');
    }
  };

  const handleSubmitFile = async (e) => {
    e.preventDefault();
    if (!selectedFile) return;
    setSubmitError(null);
    try {
      const uploadData = new FormData();
      uploadData.append('file', selectedFile);
      const res = await dispatch(uploadComplaintDocument(uploadData)).unwrap();
      if (res?.id) {
        navigate(`/complaints/${res.id}`);
      }
    } catch (err) {
      setSubmitError(typeof err === 'string' ? err : 'Failed to ingest document. Please ensure the backend API is running.');
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 className="page-title">AI Complaint Intake & Ingestion Wizard</h1>
        <p className="page-subtitle">Submit Complaint via Document Upload (PDF/Email) or Structured QMS Form</p>
      </div>

      {/* Pre-canned Sample Shortcuts */}
      <div className="glass-card" style={{ marginBottom: '1.5rem', background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.25)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <Sparkles size={18} style={{ color: '#a5b4fc' }} />
          <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#f3f4f6' }}>Quick Test Demonstration Samples:</h3>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <button
            onClick={() => handleSampleClick('critical_sterility')}
            className="btn btn-secondary"
            style={{ fontSize: '0.8rem', borderColor: '#ef4444', color: '#fca5a5' }}
          >
            <AlertOctagon size={14} /> Load Critical Sterility Sample (FDF Injectable)
          </button>

          <button
            onClick={() => handleSampleClick('api_oos')}
            className="btn btn-secondary"
            style={{ fontSize: '0.8rem', borderColor: '#f59e0b', color: '#fcd34d' }}
          >
            Load Major Assay OOS Sample (API Bulk Powder)
          </button>

          <button
            onClick={() => handleSampleClick('minor_packaging')}
            className="btn btn-secondary"
            style={{ fontSize: '0.8rem', borderColor: '#10b981', color: '#6ee7b7' }}
          >
            Load Minor Packaging Sample (FDF Tablet)
          </button>
        </div>
      </div>

      {/* Mode Tabs */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <button
          onClick={() => setActiveTab('text')}
          className={`btn ${activeTab === 'text' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ flex: 1, justifyContent: 'center' }}
        >
          <FileText size={18} /> Structured QMS Intake Form
        </button>
        <button
          onClick={() => setActiveTab('file')}
          className={`btn ${activeTab === 'file' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ flex: 1, justifyContent: 'center' }}
        >
          <Upload size={18} /> Document Ingestion (PDF / Email Upload)
        </button>
      </div>

      {submitError && (
        <div style={{
          background: 'rgba(239,68,68,0.15)', border: '1px solid #ef4444',
          borderRadius: '10px', padding: '1rem', marginBottom: '1.5rem', color: '#fca5a5',
          display: 'flex', alignItems: 'center', gap: '0.75rem'
        }}>
          <AlertOctagon size={20} style={{ color: '#ef4444' }} />
          <span>{submitError}</span>
        </div>
      )}

      {aiAnalyzing ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <div style={{
            width: '60px', height: '60px', borderRadius: '50%', margin: '0 auto 1.5rem',
            background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
            animation: 'pulse 1.5s infinite'
          }}>
            <Cpu size={32} />
          </div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', marginBottom: '0.5rem' }}>
            LangGraph Multi-Agent Engine Executing...
          </h2>
          <p style={{ color: '#9ca3af', fontSize: '0.9rem', maxWidth: '500px', margin: '0 auto' }}>
            Running Completeness Audit → ICH Q9 Risk Classification → Duplicate Batch Detection → 5-Why RCA → CAPA Recommendation → HHE Summary Generation.
          </p>
        </div>
      ) : activeTab === 'text' ? (
        <form onSubmit={handleSubmitText} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#d1d5db', marginBottom: '0.4rem' }}>
              Complaint Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g., Foreign Particulate Floating in Reconstituted Vial"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              style={{
                width: '100%', padding: '0.7rem', borderRadius: '8px',
                background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff'
              }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#d1d5db', marginBottom: '0.4rem' }}>
                Product Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Amoxicillin 500mg"
                value={formData.product_name}
                onChange={(e) => setFormData({ ...formData, product_name: e.target.value })}
                style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#d1d5db', marginBottom: '0.4rem' }}>
                Product Category *
              </label>
              <select
                value={formData.product_type}
                onChange={(e) => setFormData({ ...formData, product_type: e.target.value })}
                style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff' }}
              >
                <option value="FDF">FDF (Finished Dosage Form)</option>
                <option value="API">API (Active Pharmaceutical Ingredient)</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#d1d5db', marginBottom: '0.4rem' }}>
                Batch / Lot Number *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. BATCH-8821"
                value={formData.batch_number}
                onChange={(e) => setFormData({ ...formData, batch_number: e.target.value })}
                style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#d1d5db', marginBottom: '0.4rem' }}>
                Complainant Facility / Hospital
              </label>
              <input
                type="text"
                placeholder="e.g. St. Jude Regional Hospital"
                value={formData.complainant_name}
                onChange={(e) => setFormData({ ...formData, complainant_name: e.target.value })}
                style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#d1d5db', marginBottom: '0.4rem' }}>
                Defect Category
              </label>
              <select
                value={formData.defect_category}
                onChange={(e) => setFormData({ ...formData, defect_category: e.target.value })}
                style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff' }}
              >
                <option value="Quality">Quality / Out of Spec</option>
                <option value="Contamination">Contamination / Foreign Particle</option>
                <option value="Safety">Safety / Adverse Event</option>
                <option value="Packaging">Packaging / Seal Breach</option>
                <option value="Efficacy">Sub-potency / Efficacy Loss</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#d1d5db', marginBottom: '0.4rem' }}>
              Full Complaint Narrative & Observation Details *
            </label>
            <textarea
              required
              rows={6}
              placeholder="Describe the quality defect observation, storage conditions, lot details, and immediate impact..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff' }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
            <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 1.75rem', fontSize: '0.95rem' }}>
              <Cpu size={18} /> Ingest & Run AI Workflow Engine
            </button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleSubmitFile} className="glass-card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
          <div style={{
            border: '2px dashed rgba(255,255,255,0.2)', borderRadius: '12px', padding: '2.5rem',
            background: 'rgba(0,0,0,0.2)', cursor: 'pointer', marginBottom: '1.5rem'
          }}>
            <Upload size={40} style={{ color: '#3b82f6', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: '0.5rem' }}>
              Drag & Drop PDF Complaint Letter or Text Document
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#9ca3af', marginBottom: '1rem' }}>
              Supported formats: .pdf, .txt, .eml
            </p>
            <input
              type="file"
              accept=".pdf,.txt,.eml"
              onChange={(e) => setSelectedFile(e.target.files[0])}
              style={{ display: 'block', margin: '0 auto', color: '#9ca3af' }}
            />
          </div>

          {selectedFile && (
            <div style={{ fontSize: '0.9rem', color: '#6ee7b7', marginBottom: '1.5rem' }}>
              ✓ Selected file: <strong>{selectedFile.name}</strong> ({Math.round(selectedFile.size / 1024)} KB)
            </div>
          )}

          <button
            type="submit"
            disabled={!selectedFile}
            className="btn btn-primary"
            style={{ padding: '0.75rem 2rem', fontSize: '0.95rem' }}
          >
            <Cpu size={18} /> Ingest Document & Run LangGraph Pipeline
          </button>
        </form>
      )}
    </div>
  );
};

export default NewComplaint;
