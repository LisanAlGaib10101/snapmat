import { getCurrentUser } from '../../lib/session';
import { redirect } from 'next/navigation';
import UserProfile from '../../components/UserProfile';
// import NotesFeed from '../../components/NotesFeed';

export default async function Dashboard() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/auth/signin');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">NotesShare</h1>
              <p className="text-sm text-gray-600">
                Welcome back, {user.name}!
              </p>
            </div>
            <UserProfile />
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900">Total Earnings</h3>
            <p className="text-2xl font-bold text-green-600">₹{user.earnings}</p>
            <p className="text-sm text-gray-600">From note uploads</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900">Notes Uploaded</h3>
            <p className="text-2xl font-bold text-blue-600">{user.totalUploads}</p>
            <p className="text-sm text-gray-600">Total contributions</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900">Current Semester</h3>
            <p className="text-2xl font-bold text-purple-600">Sem {user.semester}</p>
            <p className="text-sm text-gray-600">{user.course}</p>
          </div>
        </div>

        {/* Notes Feed */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold mb-6">Recent Notes</h2>
          {/* <NotesFeed filters={{ semester: user.semester }} /> */}
        </div>
      </div>
    </div>
  );
}