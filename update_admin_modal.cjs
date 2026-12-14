const fs = require('fs');
let content = fs.readFileSync('src/components/AdminCrmModal.tsx', 'utf8');

const loginState = `
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple client-side admin access control (In production, replace with Firebase Auth)
    if (passwordInput === 'admin123') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Invalid admin password');
    }
  };

  if (isOpen && !isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
        <div className="bg-[#111] border border-neutral-800 rounded-2xl p-8 max-w-sm w-full relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-neutral-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3 mb-6 text-[#FF002B]">
            <ShieldCheck className="w-8 h-8" />
            <h2 className="text-xl font-bold text-white uppercase tracking-wider">Admin Access</h2>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2 block">Admin Password</label>
              <input 
                type="password" 
                value={passwordInput}
                onChange={e => setPasswordInput(e.target.value)}
                className="w-full bg-[#1A1A1A] border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FF002B]"
                placeholder="Enter password"
              />
            </div>
            {loginError && <p className="text-[#FF002B] text-xs font-bold">{loginError}</p>}
            <button type="submit" className="w-full py-3 bg-[#FF002B] hover:bg-[#B3001E] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors">
              Login to CRM
            </button>
          </form>
          <p className="text-neutral-600 text-xs mt-4 text-center">Default: admin123</p>
        </div>
      </div>
    );
  }
`;

content = content.replace("  const [showAddImageModal, setShowAddImageModal] = useState(false);", 
  "  const [showAddImageModal, setShowAddImageModal] = useState(false);\n" + loginState);

fs.writeFileSync('src/components/AdminCrmModal.tsx', content);
