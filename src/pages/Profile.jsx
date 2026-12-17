
import { useState } from 'react';
import { UserRound, Mail, GraduationCap, BriefcaseBusiness, Pencil, Save } from 'lucide-react';
import PageHeader from '../components/PageHeader';

function Profile() {
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Student Name',
    email: 'student@example.com',
    education: 'Master of Computer Applications',
    career: 'Frontend Development'
  });

  const change = e => setProfile({ ...profile, [e.target.name]: e.target.value });

  return (
    <div className="page">
      <PageHeader tag="YOUR ACCOUNT" title="My Profile" description="Manage your personal and career information." />

      <div className="profile-layout">
        <section className="profile-card panel">
          <div className="profile-cover" />
          <div className="profile-avatar"><UserRound size={42} /></div>
          <h2>{profile.name}</h2>
          <p className="profile-subtitle">Student · SkillSpring Member</p>
          <div className="profile-divider" />

          <div className="profile-details">
            <ProfileField icon={Mail} label="Email Address">
              {editing ? <input name="email" value={profile.email} onChange={change} /> : <strong>{profile.email}</strong>}
            </ProfileField>
            <ProfileField icon={GraduationCap} label="Education">
              {editing ? <input name="education" value={profile.education} onChange={change} /> : <strong>{profile.education}</strong>}
            </ProfileField>
            <ProfileField icon={BriefcaseBusiness} label="Career Interest">
              {editing ? <input name="career" value={profile.career} onChange={change} /> : <strong>{profile.career}</strong>}
            </ProfileField>
          </div>

          <button className="primary-button profile-edit" onClick={() => setEditing(!editing)}>
            {editing ? <><Save size={17} /> Save Changes</> : <><Pencil size={17} /> Edit Profile</>}
          </button>
        </section>

        <section className="profile-side panel">
          <h3>Your learning identity</h3>
          <p>Keep your career information up to date to make your learning journey more relevant.</p>
          <div className="profile-tip"><GraduationCap size={24} /><div><strong>Keep learning</strong><span>Develop new skills and update your goals as you grow.</span></div></div>
        </section>
      </div>
    </div>
  );
}

function ProfileField({ icon: Icon, label, children }) {
  return (
    <div className="profile-field">
      <span className="profile-field-icon"><Icon size={19} /></span>
      <div><small>{label}</small>{children}</div>
    </div>
  );
}

export default Profile;
