import { Navigate, Route, Routes } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import RegisterPage from "./frontend/pages/RegisterPage";
import RegisterSuccessPage from "./frontend/pages/RegisterSuccessPage";
import UploadPage from "./frontend/pages/UploadPage";
import PreCommitSummaryPage from "./frontend/pages/PreCommitSummaryPage";
import FlaggedRecordsPage from "./frontend/pages/FlaggedRecordsPage";
import StorageConfirmPage from "./frontend/pages/StorageConfirmPage";
import PublicSearchPage from "./frontend/pages/PublicSearchPage";

function App(){
    useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });
  }, []);
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/register" replace />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/register-success" element={<RegisterSuccessPage />} />
      <Route path="/upload" element={<UploadPage />} />
      <Route path="/pre-commit-summary" element={<PreCommitSummaryPage />} />
      <Route path="/flagged-records" element={<FlaggedRecordsPage />} />
      <Route path="/storage/confirm" element={<StorageConfirmPage />} />
      <Route path="/search" element={<PublicSearchPage />} />
    </Routes>
  )
}

export default App;
