import React from 'react';
import { CheckCircle, XCircle, AlertTriangle, Clock, Loader } from 'lucide-react';

const statusConfig = {
  success: { icon: <CheckCircle size={14} className="text-[#3D7A5E]" />, color: 'text-[#3D7A5E]', bg: 'bg-[#E8F0ED]' },
  error: { icon: <XCircle size={14} className="text-red-500" />, color: 'text-red-500', bg: 'bg-red-50' },
  warning: { icon: <AlertTriangle size={14} className="text-amber-500" />, color: 'text-amber-500', bg: 'bg-amber-50' },
  running: { icon: <Loader size={14} className="text-blue-500 animate-spin" />, color: 'text-blue-500', bg: 'bg-blue-50' },
};

const AgentConsole = ({ trail, logs }) => {
  const steps = trail?.steps || [];
  const displayItems = steps.length > 0
    ? steps
    : (logs || []).map((log, i) => ({ stepNumber: i + 1, step: 'Log', action: log, status: 'success', timestamp: new Date().toISOString() }));

  return (
    <div className="bg-white p-6 rounded-xl border-[0.5px] border-black/15 shadow-sm relative overflow-hidden h-[500px] flex flex-col">
      <div className="flex items-center justify-between mb-4 border-b-[0.5px] border-black/10 pb-4">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full animate-pulse ${trail?.status === 'success' ? 'bg-[#3D7A5E]' : trail?.status === 'failed' ? 'bg-red-500' : 'bg-blue-500'}`} />
          <span className="overline-label">
            {trail ? `Session: ${trail.sessionId?.slice(0, 16)}...` : 'Agent Console'}
          </span>
        </div>
        {trail && (
          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
            trail.status === 'success' ? 'bg-[#E8F0ED] text-[#3D7A5E]' :
            trail.status === 'failed' ? 'bg-red-50 text-red-500' :
            trail.status === 'aborted' ? 'bg-amber-50 text-amber-500' :
            'bg-blue-50 text-blue-500'
          }`}>
            {trail.status}
          </span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto space-y-1">
        {displayItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-300">
            <Clock size={32} className="mb-3" />
            <p className="text-sm">Waiting for agent activity...</p>
          </div>
        ) : (
          displayItems.map((item, i) => {
            const cfg = statusConfig[item.status] || statusConfig.success;
            const time = item.timestamp ? new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '';
            return (
              <div key={i} className={`flex gap-3 items-start p-2 rounded-lg transition-all ${cfg.bg} animate-slide-up`}>
                <span className="text-[10px] text-slate-400 mt-0.5 font-mono min-w-[60px]">{time}</span>
                <div className="flex-shrink-0 mt-0.5">{cfg.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-semibold ${cfg.color}`}>{item.step}</p>
                  <p className="text-xs text-slate-600 leading-relaxed truncate">{item.action}</p>
                  {item.details && (
                    <p className="text-[10px] text-slate-400 mt-0.5 truncate">{item.details}</p>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="mt-4 pt-4 border-t-[0.5px] border-black/10">
        <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
          <span>{displayItems.length} step{displayItems.length !== 1 ? 's' : ''} recorded</span>
          {trail?.startedAt && (
            <span>Started: {new Date(trail.startedAt).toLocaleTimeString()}</span>
          )}
        </div>
        <div className="h-0.5 w-full bg-[#F8FAFC] rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              trail?.status === 'success' ? 'bg-[#3D7A5E]' :
              trail?.status === 'failed' ? 'bg-red-500' :
              'bg-blue-500 animate-[progress_2s_ease_infinite]'
            }`}
            style={{ width: trail?.status === 'success' || trail?.status === 'failed' ? '100%' : '60%' }}
          />
        </div>
      </div>
    </div>
  );
};

export default AgentConsole;