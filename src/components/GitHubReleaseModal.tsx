import React, { useState } from 'react';
import {
  X,
  GitBranch,
  Copy,
  Check,
  ExternalLink,
  Rocket,
  Terminal,
  FileCode2,
  CheckCircle2,
} from 'lucide-react';

export const DEFAULT_GITHUB_REPO_URL = 'https://github.com/Kazuh1rosh1/CIVICFIX';

interface GitHubReleaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  repoUrl: string;
  onUpdateRepoUrl: (url: string) => void;
}

export const GitHubReleaseModal: React.FC<GitHubReleaseModalProps> = ({
  isOpen,
  onClose,
  repoUrl,
  onUpdateRepoUrl,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const cleanRepoUrl = repoUrl.trim().replace(/\.git$/, '');
  const gitRemoteUrl = `${cleanRepoUrl}.git`;

  const pushCommands = `git init
git add .
git commit -m "release: CivicFix v1.0.0 production release"
git branch -M main
git remote add origin ${gitRemoteUrl}
git push -u origin main`;

  const tagReleaseCommands = `git tag -a v1.0.0 -m "CivicFix v1.0.0 - Municipal Dispatch & 360 Street View Release"
git push origin v1.0.0`;

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const releaseChecklist = [
    { label: 'README.md & Architecture Guide', path: '/README.md' },
    { label: 'CHANGELOG.md (v1.0.0 Release Notes)', path: '/CHANGELOG.md' },
    { label: 'LICENSE (MIT Open-Source License)', path: '/LICENSE' },
    { label: 'CONTRIBUTING.md & PR/Issue Templates', path: '/CONTRIBUTING.md' },
    { label: 'GitHub Actions CI & Pages Workflow', path: '/.github/workflows/deploy.yml' },
    { label: 'Vercel & Docker Cloud Run Configs', path: '/Dockerfile & /vercel.json' },
  ];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div
        onClick={e => e.stopPropagation()}
        className="bg-white rounded-xl max-w-2xl w-full border border-[#1B1212]/20 shadow-xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 bg-[#1B1212] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <GitBranch className="w-5 h-5 text-[#F4BB44]" />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold">GitHub Release & Deployment Suite</h3>
                <span className="px-2 py-0.5 text-[11px] font-mono-tabular font-bold bg-[#A51C30] text-white rounded">
                  v1.0.0
                </span>
              </div>
              <p className="text-xs text-neutral-300 mt-0.5">
                Configured for repository Kazuh1rosh1/CIVICFIX
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-white/70 hover:text-white p-1 rounded transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 overflow-y-auto text-xs">
          {/* Active Repository Link & Input */}
          <div className="p-4 rounded-lg bg-[#FAFAFA] border border-[#1B1212]/15 space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="font-bold uppercase tracking-wide text-[#1B1212]">
                Linked GitHub Repository URL
              </label>
              <a
                href={cleanRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A51C30] hover:underline font-bold flex items-center gap-1"
              >
                <span>Open on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <input
              type="url"
              value={repoUrl}
              onChange={e => onUpdateRepoUrl(e.target.value)}
              placeholder="https://github.com/Kazuh1rosh1/CIVICFIX"
              className="w-full px-3 py-2 text-xs font-mono-tabular bg-white border border-[#1B1212]/20 rounded-md text-[#1B1212] focus:outline-none focus:border-[#A51C30]"
            />
          </div>

          {/* Ready-to-Run Git Push Commands */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold uppercase tracking-wide text-[#1B1212] flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-[#A51C30]" />
                1. Push Release to Your GitHub Repository
              </span>
              <button
                type="button"
                onClick={() => handleCopy('push', pushCommands)}
                className="px-2.5 py-1 rounded bg-[#1B1212] hover:bg-[#1B1212]/85 text-white text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
              >
                {copiedKey === 'push' ? (
                  <>
                    <Check className="w-3 h-3 text-[#F4BB44]" />
                    <span>Copied Commands</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy Commands</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-3.5 rounded-lg bg-[#1B1212] text-neutral-100 font-mono-tabular text-[11px] overflow-x-auto leading-relaxed">
              {pushCommands}
            </pre>
          </div>

          {/* Tagging v1.0.0 Release */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold uppercase tracking-wide text-[#1B1212] flex items-center gap-1.5">
                <Rocket className="w-3.5 h-3.5 text-[#A51C30]" />
                2. Publish Git Tag v1.0.0
              </span>
              <button
                type="button"
                onClick={() => handleCopy('tag', tagReleaseCommands)}
                className="px-2.5 py-1 rounded bg-[#FAFAFA] border border-[#1B1212]/20 hover:bg-neutral-200 text-[#1B1212] text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
              >
                {copiedKey === 'tag' ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-700" />
                    <span>Copied Tag</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy Tag Script</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-3 rounded-lg bg-[#1B1212] text-neutral-100 font-mono-tabular text-[11px] overflow-x-auto leading-relaxed">
              {tagReleaseCommands}
            </pre>
          </div>

          {/* Included Release Artifacts Checklist */}
          <div className="space-y-2">
            <span className="font-bold uppercase tracking-wide text-[#1B1212] flex items-center gap-1.5">
              <FileCode2 className="w-3.5 h-3.5 text-[#A51C30]" />
              Included Repository & Deployment Files
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {releaseChecklist.map(item => (
                <div
                  key={item.label}
                  className="p-2.5 rounded-lg bg-[#FAFAFA] border border-[#1B1212]/10 flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#1B1212]">{item.label}</div>
                    <div className="text-[11px] font-mono-tabular text-[#1B1212]/60">
                      {item.path}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-[#FAFAFA] border-t border-[#1B1212]/10 flex items-center justify-between shrink-0">
          <a
            href={cleanRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-[#1B1212] hover:text-[#A51C30] flex items-center gap-1.5 transition-colors"
          >
            <span>github.com/Kazuh1rosh1/CIVICFIX</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold text-white bg-[#A51C30] hover:bg-[#8B1728] rounded-lg transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
