import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SearchBar from './search'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
	const { user, isAuthenticated, logout } = useAuth()
	const [dropdownOpen, setDropdownOpen] = useState(false)
	const dropdownRef = useRef(null)

	// Close dropdown when clicking outside
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				setDropdownOpen(false)
			}
		}
		document.addEventListener('mousedown', handleClickOutside)
		return () => document.removeEventListener('mousedown', handleClickOutside)
	}, [])

	const getInitials = () => {
		if (!user || !user.username) return 'YT'
		return user.username.slice(0, 2).toUpperCase()
	}

	return (
		<div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3">
			<Link to="/" className="flex items-center gap-3">
				<div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-500 text-sm font-bold uppercase tracking-widest text-white">
					yt
				</div>
				<div>
					<p className="text-xs uppercase tracking-[0.3em] text-rose-300">Stream</p>
					<p className="text-lg font-semibold text-white">PulseTube</p>
				</div>
			</Link>

			<div className="w-full max-w-xl flex-1">
				<SearchBar />
			</div>

			<div className="flex items-center gap-3">
				{isAuthenticated && (
					<Link
						to="/upload"
						className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:border-rose-300/60 hover:bg-white/10"
					>
						<span className="text-rose-200">+</span>
						Upload
					</Link>
				)}

				{isAuthenticated ? (
					<div className="relative" ref={dropdownRef}>
						<button
							onClick={() => setDropdownOpen(!dropdownOpen)}
							className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-rose-400 text-sm font-semibold text-slate-950 transition hover:scale-105 active:scale-95"
							aria-label="Toggle user menu"
						>
							{getInitials()}
						</button>

						{dropdownOpen && (
							<div className="absolute right-0 mt-2.5 w-56 origin-top-right rounded-2xl border border-white/10 bg-slate-950/90 p-2 shadow-2xl backdrop-blur-2xl animate-fadeIn z-50">
								<div className="px-3 py-2">
									<p className="text-xs font-semibold text-rose-400 uppercase tracking-wider">Account</p>
									<p className="text-sm font-semibold text-white truncate">{user.username}</p>
									<p className="text-xs text-slate-400 truncate">{user.email}</p>
								</div>
								<div className="my-1.5 border-t border-white/5"></div>
								<Link
									to="/profile"
									onClick={() => setDropdownOpen(false)}
									className="flex w-full items-center rounded-xl px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition"
								>
									View Profile
								</Link>
								<Link
									to="/history"
									onClick={() => setDropdownOpen(false)}
									className="flex w-full items-center rounded-xl px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition"
								>
									Watch History
								</Link>
								<div className="my-1.5 border-t border-white/5"></div>
								<button
									onClick={() => {
										logout()
										setDropdownOpen(false)
									}}
									className="flex w-full items-center rounded-xl px-3 py-2 text-sm text-red-400 hover:bg-red-950/20 hover:text-red-300 transition"
								>
									Sign Out
								</button>
							</div>
						)}
					</div>
				) : (
					<Link
						to="/auth"
						className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-rose-500/20 hover:scale-[1.03] transition-all"
					>
						Sign In
					</Link>
				)}
			</div>
		</div>
	)
}

export default Navbar
