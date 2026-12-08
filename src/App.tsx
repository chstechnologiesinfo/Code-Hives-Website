import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TransformationSection } from './components/TransformationSection';
import { CoursesSection } from './components/CoursesSection';
import { InternshipSection } from './components/InternshipSection';
import { MentorshipSection } from './components/MentorshipSection';
import { CertificationSection } from './components/CertificationSection';
import { TestimonialsAndFaq } from './components/TestimonialsAndFaq';
import { Footer } from './components/Footer';
import { ApplyModal } from './components/ApplyModal';

export function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');

  const handleOpenApply = (defaultCourse?: string) => {
    setSelectedCourse(defaultCourse ?? '');
    setModalOpen(true);
  };

  return (
    <>
      <Navbar onApplyClick={handleOpenApply} />
      <main>
        <HeroSection onApplyClick={handleOpenApply} />
        <TransformationSection />
        <CoursesSection onApplyClick={handleOpenApply} />
        <InternshipSection onApplyClick={handleOpenApply} />
        <MentorshipSection />
        <CertificationSection onApplyClick={handleOpenApply} />
        <TestimonialsAndFaq />
      </main>
      <Footer onApplyClick={handleOpenApply} />
      <ApplyModal
        isOpen={modalOpen}
        defaultCourse={selectedCourse}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}

export default App;
