import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { MedicalReport } from '../types';
import { FileText, ClipboardList, Activity, AlertTriangle, Plane, Calendar, MapPin, CheckCircle, XCircle } from 'lucide-react';

interface DiagnosisPanelProps {
  report: MedicalReport;
}

const DiagnosisPanel: React.FC<DiagnosisPanelProps> = ({ report }) => {
  const reportType = report.reportType || 'assessment';

  // --- EMERGENCY VIEW ---
  if (reportType === 'emergency') {
    return (
      <div className="mt-6 mb-4 space-y-6 w-full max-w-2xl animate-pulse">
        <div className="bg-red-50 border-2 border-red-500 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4 text-red-700">
            <AlertTriangle className="w-8 h-8" />
            <div>
               <h3 className="font-bold text-xl uppercase tracking-wider">Medical Emergency</h3>
               <p className="font-semibold">{report.urgency || "SEEK IMMEDIATE CARE"}</p>
            </div>
          </div>
          
          <div className="mb-6">
            <p className="text-red-900 font-medium text-lg mb-2">{report.emergencyType}</p>
            <p className="text-red-800/80">{report.reasoning}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white/60 p-4 rounded-xl">
              <span className="flex items-center gap-2 font-bold text-green-700 mb-2">
                <CheckCircle className="w-4 h-4" /> IMMEDIATE ACTIONS
              </span>
              <ul className="space-y-2">
                {report.immediateActions?.map((action, i) => (
                  <li key={i} className="text-sm text-stone-800 font-medium">• {action}</li>
                ))}
              </ul>
            </div>
            
            <div className="bg-white/60 p-4 rounded-xl">
               <span className="flex items-center gap-2 font-bold text-red-700 mb-2">
                <XCircle className="w-4 h-4" /> DO NOT
              </span>
              <ul className="space-y-2">
                {report.doNotDo?.map((action, i) => (
                  <li key={i} className="text-sm text-stone-800">• {action}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- MEDICAL TOURISM VIEW ---
  if (reportType === 'medicalTourismInquiry') {
    return (
      <div className="mt-6 mb-4 space-y-6 w-full max-w-2xl">
        <div className="bg-teal-50 p-5 rounded-2xl border border-teal-100 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Plane className="w-5 h-5 text-teal-600" />
            <h4 className="font-serif text-lg font-medium text-stone-900">Medical Tourism: {report.procedure}</h4>
          </div>

          <div className="grid gap-4 mb-6">
            {report.recommendedDestinations?.map((dest, i) => (
              <div key={i} className="bg-white p-4 rounded-xl border border-teal-100/50 shadow-sm flex flex-col md:flex-row justify-between gap-4">
                 <div>
                   <div className="flex items-center gap-2 mb-1">
                     <MapPin className="w-4 h-4 text-teal-500" />
                     <span className="font-bold text-stone-900">{dest.country}</span>
                   </div>
                   <p className="text-sm text-stone-600">{dest.strengths}</p>
                 </div>
                 <div className="bg-green-50 px-3 py-2 rounded-lg self-start md:self-center shrink-0">
                    <span className="text-xs text-green-700 font-bold block">SAVINGS</span>
                    <span className="text-sm font-bold text-green-800">{dest.estimatedSavings}</span>
                 </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4">
             <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-teal-600 mt-0.5" />
                <div>
                   <h5 className="font-semibold text-stone-900 text-sm">Typical Timeline</h5>
                   <p className="text-sm text-stone-600 leading-relaxed">{report.typicalTimeline}</p>
                </div>
             </div>
             
             <div className="bg-white p-4 rounded-xl border border-stone-100">
               <h5 className="font-semibold text-stone-900 text-sm mb-2">Key Considerations</h5>
               <ul className="list-disc list-inside text-sm text-stone-600 space-y-1">
                 {report.considerations?.map((item, i) => (
                   <li key={i}>{item}</li>
                 ))}
               </ul>
             </div>
          </div>
        </div>
      </div>
    );
  }

  // --- STANDARD ASSESSMENT VIEW ---
  return (
    <div className="mt-6 mb-4 space-y-6 w-full max-w-2xl">
      
      {/* Red Flags Alert */}
      {report.redFlags && report.redFlags.length > 0 && (
         <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl flex gap-3 items-start">
            <AlertTriangle className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-orange-800 mb-1">Watch for Warning Signs</h4>
              <ul className="list-disc list-inside text-sm text-orange-800/80">
                {report.redFlags.map((flag, i) => <li key={i}>{flag}</li>)}
              </ul>
            </div>
         </div>
      )}

      {/* Probability Chart */}
      {report.diagnoses && report.diagnoses.length > 0 && (
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-blue-600" />
            <h4 className="font-serif text-lg font-medium text-stone-900">Potential Diagnoses</h4>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={report.diagnoses}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
              >
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  width={120} 
                  tick={{ fontSize: 12, fill: '#57534e' }} 
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  cursor={{fill: '#f5f5f4'}}
                />
                <Bar dataKey="probability" radius={[0, 4, 4, 0]} barSize={24}>
                  {report.diagnoses.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#2563eb' : '#94a3b8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-stone-400 mt-2 italic text-center">Probabilities are estimated by AI based on provided symptoms.</p>
        </div>
      )}

      {/* Treatment Plan */}
      {report.treatmentPlan && report.treatmentPlan.length > 0 && (
        <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100">
          <div className="flex items-center gap-2 mb-3">
            <ClipboardList className="w-5 h-5 text-blue-600" />
            <h4 className="font-serif text-lg font-medium text-stone-900">Recommended Plan</h4>
          </div>
          <ul className="space-y-2">
              {report.treatmentPlan.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-stone-700">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">{i + 1}</span>
                      {step}
                  </li>
              ))}
          </ul>
          {report.suggestedSpecialist && (
             <div className="mt-4 pt-4 border-t border-blue-100">
                <p className="text-sm text-blue-800 font-medium">Suggested Specialist: <span className="font-normal text-stone-700">{report.suggestedSpecialist}</span></p>
             </div>
          )}
        </div>
      )}

      {/* SOAP Note */}
      {report.soapNote && (
        <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200">
           <div className="flex items-center gap-2 mb-3">
            <FileText className="w-5 h-5 text-stone-600" />
            <h4 className="font-serif text-lg font-medium text-stone-900">SOAP Note (For Provider)</h4>
          </div>
          <div className="grid gap-4 text-sm">
              <div>
                  <span className="font-bold text-stone-900 block mb-1">Subjective</span>
                  <p className="text-stone-600">{report.soapNote.subjective}</p>
              </div>
              <div>
                  <span className="font-bold text-stone-900 block mb-1">Objective</span>
                  <p className="text-stone-600">{report.soapNote.objective}</p>
              </div>
              <div>
                  <span className="font-bold text-stone-900 block mb-1">Assessment</span>
                  <p className="text-stone-600">{report.soapNote.assessment}</p>
              </div>
              <div>
                  <span className="font-bold text-stone-900 block mb-1">Plan</span>
                  <p className="text-stone-600">{report.soapNote.plan}</p>
              </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiagnosisPanel;
