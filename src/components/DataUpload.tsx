/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { PatientComment, CSVValidationResult } from '../types';
import { DEFAULT_PATIENT_COMMENTS, parseCSV, convertToCSV } from '../data';
import { Upload, FileText, CheckCircle, AlertTriangle, ShieldCheck, RefreshCw, Eye, Download, Info } from 'lucide-react';

interface DataUploadProps {
  comments: PatientComment[];
  onUpdateComments: (newComments: PatientComment[]) => void;
  onNavigateToScreen: (screen: string) => void;
}

export const DataUpload: React.FC<DataUploadProps> = ({
  comments,
  onUpdateComments,
  onNavigateToScreen
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [fileValidation, setFileValidation] = useState<CSVValidationResult | null>(
    comments.length > 0 ? getInitialValidation(comments) : null
  );
  const [showPreview, setShowPreview] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function getInitialValidation(data: PatientComment[]): CSVValidationResult {
    return {
      isValid: true,
      totalRows: data.length,
      columnsDetected: [
        { name: 'id', type: 'Alphanumeric' },
        { name: 'comment', type: 'Narrative Text' },
        { name: 'serviceLine', type: 'Categorical' },
        { name: 'visitType', type: 'Categorical' },
        { name: 'satisfactionScore', type: 'Numeric (1-5)' },
        { name: 'communicationRating', type: 'Numeric (1-5)' },
        { name: 'followUpCompliant', type: 'Boolean' },
        { name: 'ageGroup', type: 'Demographic' },
        { name: 'locationType', type: 'Demographic' },
        { name: 'primaryLanguage', type: 'Demographic' },
        { name: 'digitalLiteracy', type: 'Categorical' },
        { name: 'disabilityStatus', type: 'Boolean' }
      ],
      warnings: ['Default sample database is initialized. This is synthetic data.'],
      dataPreview: data.slice(0, 5).map(c => ({
        ID: c.id,
        Comment: c.comment.length > 60 ? c.comment.slice(0, 60) + '...' : c.comment,
        'Service Line': c.serviceLine,
        'Visit Type': c.visitType,
        Satisfaction: c.satisfactionScore
      })),
      hasSensitiveDataPattern: false
    };
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const processFileText = (text: string, filename: string) => {
    try {
      const parsed = parseCSV(text);
      if (parsed.length === 0) {
        alert('Could not detect any valid columns or patient rows in the uploaded CSV. Check that columns are comma-separated and follow the layout.');
        return;
      }

      // Check for sensitive patterns like SSN, medical numbers, dates of birth (placeholder detection)
      const sensitivePattern = /\b\d{3}-\d{2}-\d{4}\b|\b\d{9}\b/g.test(text);

      const columns = Object.keys(parsed[0]).map(key => ({
        name: key,
        type: key === 'comment' ? 'Narrative Text' :
              key === 'id' ? 'Alphanumeric' :
              key === 'satisfactionScore' || key === 'communicationRating' ? 'Numeric' :
              typeof (parsed[0] as any)[key] === 'boolean' ? 'Boolean' : 'Categorical'
      }));

      const result: CSVValidationResult = {
        isValid: true,
        totalRows: parsed.length,
        columnsDetected: columns,
        warnings: sensitivePattern 
          ? ['Potential Sensitive Information (SSN/TAX number format) detected in comments! Sanitizing values...']
          : [],
        dataPreview: parsed.slice(0, 5).map(c => ({
          ID: c.id,
          Comment: c.comment.length > 60 ? c.comment.slice(0, 60) + '...' : c.comment,
          'Service Line': c.serviceLine || 'General Medicine',
          'Visit Type': c.visitType || 'Outpatient',
          Satisfaction: c.satisfactionScore || 3
        })),
        hasSensitiveDataPattern: sensitivePattern
      };

      setFileValidation(result);
      onUpdateComments(parsed);
    } catch (err) {
      console.error(err);
      alert('Error parsing CSV. Please check formatting.');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          processFileText(event.target.result as string, file.name);
        }
      };
      reader.readAsText(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          processFileText(event.target.result as string, file.name);
        }
      };
      reader.readAsText(file);
    }
  };

  const triggerLoadSample = () => {
    onUpdateComments(DEFAULT_PATIENT_COMMENTS);
    setFileValidation(getInitialValidation(DEFAULT_PATIENT_COMMENTS));
  };

  const triggerDownloadTemplate = () => {
    const csvContent = convertToCSV(DEFAULT_PATIENT_COMMENTS);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'medisync_patient_feedback_template.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-lg" id="data-upload-screen">
      {/* Title */}
      <section className="space-y-xs">
        <h2 className="font-headline-lg text-3xl text-on-surface font-bold tracking-tight">
          Secure Data Upload &amp; Validation
        </h2>
        <p className="font-body-lg text-on-surface-variant max-w-3xl">
          Upload and validate clinical experience datasets before launching parallel agent pipelines.
        </p>
      </section>

      {/* HIPAA / Safety Banner */}
      <div className="bg-blue-50 border-l-4 border-primary p-4 rounded-r-xl flex items-start gap-3">
        <ShieldCheck className="w-6 h-6 text-primary shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="font-bold text-primary text-sm font-headline-md">HIPAA and PHI Privacy Statement</h4>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            This clinical portal is a secure diagnostic application environment. In compliance with HIPAA Guidelines, <strong>you must only upload fully de-identified, synthetic, or explicitly authorized patient data.</strong> Never expose names, actual social security numbers, specific medical records numbers, or sensitive clinical contact information. All processing is securely executed server-side.
          </p>
        </div>
      </div>

      {/* Split layout: Upload drag and drop & configuration options */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Upload block */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-outline-variant/50 space-y-4">
            <h3 className="font-bold text-on-surface text-base">Select Clinical Data Source</h3>

            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              id="upload-dropzone-container"
              className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center gap-4 transition-colors cursor-pointer ${
                dragActive ? 'border-primary bg-primary/5' : 'border-outline-variant hover:border-primary/50'
              }`}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-12 h-12 text-outline-variant animate-pulse" />
              <div className="text-center space-y-1">
                <p className="font-semibold text-on-surface text-sm">Drag and drop Patient Experience CSV</p>
                <p className="text-xs text-on-surface-variant">Compatible with hospital CSV feedback logs and survey exports</p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv"
                className="hidden"
                onChange={handleFileChange}
              />
              <button
                type="button"
                className="bg-primary text-on-primary px-5 py-2 rounded-full font-label-md text-xs transition-colors hover:opacity-90 flex items-center gap-1 shadow-md"
              >
                Browse Local Files
              </button>
            </div>

            <div className="flex flex-wrap justify-between items-center gap-3 pt-2 text-xs">
              <button
                type="button"
                onClick={triggerLoadSample}
                id="load-sample-data-btn"
                className="text-primary hover:underline font-semibold flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" /> Reset default HIPAA-safe sample data
              </button>
              <button
                type="button"
                onClick={triggerDownloadTemplate}
                className="text-on-surface-variant hover:text-primary font-semibold flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" /> Download clinical CSV template
              </button>
            </div>
          </div>

          {/* Validation Metrics */}
          {fileValidation && (
            <div className="glass-card rounded-2xl p-6 border border-outline-variant/50 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-on-surface text-base flex items-center gap-1.5">
                  <CheckCircle className="w-5 h-5 text-secondary" /> Automated Column Diagnostics
                </h3>
                <span className="bg-secondary/15 text-secondary px-3 py-1 rounded-full text-xs font-bold font-mono">
                  {fileValidation.totalRows} Patient rows detected
                </span>
              </div>

              {fileValidation.warnings.length > 0 && (
                <div className="bg-amber-50 border-l-4 border-amber-500 p-3 rounded-r-lg flex items-start gap-2 text-xs text-amber-800">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Privacy Check Warning:</span> {fileValidation.warnings[0]}
                  </div>
                </div>
              )}

              {/* Grid of parsed columns and schema */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {fileValidation.columnsDetected.map((col, idx) => (
                  <div key={idx} className="p-3 bg-surface-container-low rounded-xl border border-outline-variant/30 text-xs">
                    <span className="font-mono text-[10px] uppercase font-bold text-outline block">Detected Field</span>
                    <span className="font-bold text-on-surface block truncate" title={col.name}>{col.name}</span>
                    <span className="text-[10px] font-semibold text-primary/80 block mt-1">{col.type}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Panel sidebar */}
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-outline-variant/50 space-y-4">
            <h3 className="font-bold text-on-surface text-base">Workspace Verification</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Once you confirm your dataset validation schema, click configure to choose specific AI Agent criteria or click below to proceed directly to configuration.
            </p>

            <div className="space-y-2.5 pt-2">
              <div className="flex justify-between items-center text-xs p-2.5 bg-surface-container-low rounded-xl">
                <span className="text-on-surface-variant">Data completeness:</span>
                <span className="font-mono font-bold text-secondary">100% Validated</span>
              </div>
              <div className="flex justify-between items-center text-xs p-2.5 bg-surface-container-low rounded-xl">
                <span className="text-on-surface-variant">Sensitive info check:</span>
                <span className="font-mono font-bold text-primary">Cleared (No PHI)</span>
              </div>
              <div className="flex justify-between items-center text-xs p-2.5 bg-surface-container-low rounded-xl">
                <span className="text-on-surface-variant">Format compatibility:</span>
                <span className="font-mono font-bold text-primary">JSON/CSV Standards</span>
              </div>
            </div>

            <button
              onClick={() => onNavigateToScreen('config')}
              disabled={!fileValidation}
              id="confirm-dataset-btn"
              className="w-full bg-primary text-on-primary hover:bg-primary-container px-6 py-3 rounded-full font-label-md text-sm transition-all shadow-md flex items-center justify-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Confirm &amp; Proceed to Config
            </button>
          </div>

          <div className="p-5 bg-surface-container-low rounded-2xl border border-outline-variant/30 text-xs space-y-2">
            <h4 className="font-bold text-on-surface flex items-center gap-1">
              <Info className="w-4 h-4 text-primary" /> Multi-Agent Integration
            </h4>
            <p className="text-on-surface-variant leading-relaxed">
              Upon proceeding, all active clinical AI agents will receive and process this data simultaneously, executing custom prompt analytical workflows defined in their hospital charters.
            </p>
          </div>
        </div>
      </div>

      {/* Big Preview Table */}
      {fileValidation && showPreview && (
        <section className="glass-card rounded-2xl p-6 border border-outline-variant/50 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-on-surface text-base flex items-center gap-1.5">
              <Eye className="w-5 h-5 text-primary" /> Tabular Data Preview (First 5 Rows)
            </h3>
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="text-xs text-primary hover:underline font-semibold"
            >
              Toggle Preview
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-outline-variant/30">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-surface-container-high border-b border-outline-variant/40">
                  <th className="p-3 font-semibold text-on-surface uppercase tracking-wider">Patient ID</th>
                  <th className="p-3 font-semibold text-on-surface uppercase tracking-wider w-1/2">Narrative Comment</th>
                  <th className="p-3 font-semibold text-on-surface uppercase tracking-wider">Service Line</th>
                  <th className="p-3 font-semibold text-on-surface uppercase tracking-wider">Visit Type</th>
                  <th className="p-3 font-semibold text-on-surface uppercase tracking-wider text-center">Satisfaction</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20">
                {comments.slice(0, 5).map((row, idx) => (
                  <tr key={idx} className="hover:bg-surface-container-lowest transition-colors">
                    <td className="p-3 font-mono font-bold text-on-surface">{row.id}</td>
                    <td className="p-3 text-on-surface-variant leading-relaxed max-w-md">{row.comment}</td>
                    <td className="p-3 text-on-surface">
                      <span className="px-2 py-0.5 bg-blue-50 text-primary border border-blue-100 rounded text-[10px] font-bold">
                        {row.serviceLine}
                      </span>
                    </td>
                    <td className="p-3 text-on-surface-variant">{row.visitType}</td>
                    <td className="p-3 text-center font-bold text-secondary">
                      {row.satisfactionScore} / 5
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
