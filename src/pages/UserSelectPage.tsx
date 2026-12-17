import { useUserStore } from '../stores/userStore';
import { USERS } from '../utils/constants';
import { useNavigate } from 'react-router-dom';

export default function UserSelectPage() {
  const { setUser } = useUserStore();
  const navigate = useNavigate();

  const handleSelect = (userId: string) => {
    setUser(userId);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="text-center mb-12">
        <h1 className="font-display text-4xl font-bold text-forest mb-2">MyBilly</h1>
        <p className="text-foreground/60">La tua libreria digitale condivisa</p>
      </div>

<<<<<<< HEAD
      <div className="flex flex-col sm:flex-row gap-6 w-full max-w-md">
=======
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full max-w-lg">
>>>>>>> master
        {USERS.map((user) => (
          <button
            key={user.id}
            onClick={() => handleSelect(user.id)}
<<<<<<< HEAD
            className="flex-1 flex flex-col items-center gap-4 p-8 rounded-3xl bg-surface border-2 border-foreground/5 transition-all duration-300 hover:border-forest/30 hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-forest/50"
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-white text-3xl font-display font-bold shadow-lg"
=======
            className="flex flex-col items-center gap-3 p-6 rounded-3xl bg-surface border-2 border-foreground/5 transition-all duration-300 hover:border-forest/30 hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-forest/50"
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-display font-bold shadow-lg"
>>>>>>> master
              style={{ backgroundColor: user.avatarColor }}
            >
              {user.name[0]}
            </div>
<<<<<<< HEAD
            <span className="font-display text-xl font-semibold text-foreground">{user.name}</span>
=======
            <span className="font-display text-base font-semibold text-foreground">{user.name}</span>
>>>>>>> master
          </button>
        ))}
      </div>
    </div>
  );
}
