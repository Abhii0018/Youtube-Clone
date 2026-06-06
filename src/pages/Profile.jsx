import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const categoryDetails = {
  Sports: { image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=600&q=80', desc: 'Trending sports matches, live streams, and analysis.' },
  Education: { image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80', desc: 'Tutorials, documentaries, and academic lessons.' },
  Movies: { image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80', desc: 'Trailers, reviews, and cinematic releases.' },
  Music: { image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80', desc: 'Music videos, tracks, concerts, and covers.' },
  News: { image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=600&q=80', desc: 'Global news updates, local reporting, and current events.' },
  Others: { image: 'https://images.unsplash.com/photo-1497005367839-6e852de72767?q=80&w=2067&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', desc: 'Various topics, custom uploads, and miscellaneous videos.' }
};

const Profile = () => {
  const { user, isAuthenticated, loading, logout } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-16 w-16 animate-spin rounded-full border-4 border-slate-700 border-t-rose-500"></div>
          <p className="text-sm text-slate-400">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-slate-950/40 p-8 text-center shadow-2xl backdrop-blur-2xl">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500"></div>
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-slate-900 border border-white/5 text-slate-400">
            <svg className="h-10 w-10 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Unlock Your Library</h2>
          <p className="mt-3 text-sm text-slate-400">
            Sign in to check your saved details, track your watch history, customize your favorite content categories, and access exclusive uploads.
          </p>
          <Link
            to="/auth"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/20 hover:scale-[1.03] transition-all"
          >
            Sign In Now
          </Link>
        </div>
      </div>
    );
  }

  // Fallback defaults for legacy test users without profile fields
  const userGender = user.gender || 'Not Specified';
  const userAge = user.age || 'Not Specified';
  const userFavorites = user.favoriteContent || [];

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12 animate-fadeIn">
      {/* Profile Header Dashboard Card */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/40 p-6 md:p-8 shadow-2xl backdrop-blur-2xl">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500"></div>
        
        {/* Glow behind avatar */}
        <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-indigo-500/15 blur-[60px] pointer-events-none"></div>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
          <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-400 to-rose-400 text-3xl font-extrabold text-slate-950 shadow-xl shadow-indigo-500/10">
            {user.username.slice(0, 2).toUpperCase()}
          </div>
          
          <div className="flex-1 text-center md:text-left space-y-4">
            <div>
              <span className="inline-flex rounded-full bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-300 border border-rose-500/20">
                PulseTube Member
              </span>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white">{user.username}</h1>
              <p className="text-slate-400 text-sm mt-1">{user.email}</p>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <div className="flex items-center gap-2 rounded-2xl border border-white/5 bg-white/5 px-4 py-2.5 text-sm">
                <span className="text-slate-400 font-medium">Gender:</span>
                <span className="text-white font-semibold">{userGender}</span>
              </div>
              <div className="flex items-center gap-2 rounded-2xl border border-white/5 bg-white/5 px-4 py-2.5 text-sm">
                <span className="text-slate-400 font-medium">Age:</span>
                <span className="text-white font-semibold">{userAge}</span>
              </div>
            </div>
          </div>

          <button
            onClick={logout}
            className="md:self-start rounded-full border border-red-500/20 bg-red-950/20 px-6 py-2.5 text-sm font-semibold text-red-400 hover:bg-red-950/40 hover:text-red-300 transition"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Favorite Content Preferences Section */}
      <div className="space-y-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Your Feed Preferences</h2>
          <p className="text-sm text-slate-400 mt-1">Your selected interest categories that power your recommendations.</p>
        </div>

        {userFavorites.length === 0 ? (
          <div className="rounded-2xl border border-white/5 bg-slate-950/20 p-8 text-center text-slate-400">
            You haven't selected any favorite content categories yet. Update them in your settings.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {userFavorites.map((fav) => {
              const details = categoryDetails[fav] || { image: '/images/movies.png', desc: 'Custom saved media categories.' };
              return (
                <div
                  key={fav}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/40 transition hover:border-rose-500/30 hover:scale-[1.02] shadow-lg"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden relative">
                    <img
                      src={details.image}
                      alt={fav}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                    <div className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-rose-500 text-white shadow shadow-rose-500/30 border border-rose-400/20">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div className="p-4 space-y-1 bg-slate-950/60">
                    <h3 className="text-md font-bold text-white tracking-wide uppercase">{fav}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{details.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Library shortcuts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          to="/history"
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/40 p-6 transition hover:border-indigo-500/30 hover:bg-slate-950/60"
        >
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition">Watch History</h3>
              <p className="text-xs text-slate-400">Review videos you have previously watched.</p>
            </div>
            <span className="text-slate-400 group-hover:translate-x-1 group-hover:text-indigo-400 transition-all">➜</span>
          </div>
        </Link>

        <Link
          to="/upload"
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/40 p-6 transition hover:border-rose-500/30 hover:bg-slate-950/60"
        >
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white group-hover:text-rose-400 transition">Upload Videos</h3>
              <p className="text-xs text-slate-400">Publish your videos and manage your uploads.</p>
            </div>
            <span className="text-slate-400 group-hover:translate-x-1 group-hover:text-rose-400 transition-all">➜</span>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Profile;
