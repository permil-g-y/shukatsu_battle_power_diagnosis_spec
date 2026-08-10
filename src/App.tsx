import { useCallback, useMemo, useState } from "react";
import { AppShell } from "./components/AppShell";
import { Attributes as AttributesPage } from "./pages/Attributes";
import { Calculating } from "./pages/Calculating";
import { Diagnosis } from "./pages/Diagnosis";
import { Guide } from "./pages/Guide";
import { Home } from "./pages/Home";
import { Result } from "./pages/Result";
import { track } from "./lib/analytics";
import { buildResult } from "./lib/resultEngine";
import { clearDiagnosis, loadDiagnosis, saveDiagnosis } from "./lib/storage";
import type { Attributes, DiagnosisResult } from "./types/diagnosis";

type Screen =
  | "home"
  | "attributes"
  | "guide"
  | "diagnosis"
  | "calculating"
  | "result";

export default function App() {
  const saved = useMemo(() => loadDiagnosis(), []);

  const [screen, setScreen] = useState<Screen>("home");
  const [attributes, setAttributes] = useState<Attributes | null>(
    saved?.attributes ?? null
  );
  const [answers, setAnswers] = useState<Record<string, string>>(
    saved?.answers ?? {}
  );
  const [result, setResult] = useState<DiagnosisResult | null>(() => {
    if (saved?.attributes && saved?.answers && saved?.result) {
      // 保存済みの回答から結果を再構築（ロジック更新にも追従できる）
      return buildResult({ attributes: saved.attributes, answers: saved.answers });
    }
    return null;
  });

  const handleAttributesComplete = (attrs: Attributes) => {
    setAttributes(attrs);
    setScreen("guide");
    window.scrollTo({ top: 0 });
  };

  const handleDiagnosisComplete = (finalAnswers: Record<string, string>) => {
    if (!attributes) return;
    setAnswers(finalAnswers);

    const built = buildResult({ attributes, answers: finalAnswers });
    setResult(built);

    saveDiagnosis({
      attributes,
      answers: finalAnswers,
      scores: { ...built.scores, battlePower: built.battlePower },
      result: {
        rank: built.rank,
        type: built.type.name,
        strongest: built.strongest.label,
        weakest: built.weakest.label,
        boss: built.boss.name,
      },
    });

    track("diagnosis_completed", {
      battlePower: built.battlePower,
      rank: built.rank,
      type: built.type.name,
    });

    setScreen("calculating");
  };

  const handleCalculatingDone = useCallback(() => {
    setScreen("result");
  }, []);

  const handleRetry = () => {
    clearDiagnosis();
    setAnswers({});
    setAttributes(null);
    setResult(null);
    setScreen("home");
    window.scrollTo({ top: 0 });
  };

  return (
    <AppShell>
      {screen === "home" && (
        <Home
          hasSavedResult={result !== null}
          onStart={() => setScreen("attributes")}
          onShowResult={() => setScreen("result")}
        />
      )}
      {screen === "attributes" && (
        <AttributesPage
          onComplete={handleAttributesComplete}
          onBack={() => setScreen("home")}
        />
      )}
      {screen === "guide" && (
        <Guide
          onStart={() => setScreen("diagnosis")}
          onBack={() => setScreen("attributes")}
        />
      )}
      {screen === "diagnosis" && (
        <Diagnosis
          initialAnswers={answers}
          onComplete={handleDiagnosisComplete}
          onBack={() => setScreen("guide")}
        />
      )}
      {screen === "calculating" && <Calculating onDone={handleCalculatingDone} />}
      {screen === "result" && result && attributes && (
        <Result result={result} attributes={attributes} onRetry={handleRetry} />
      )}
    </AppShell>
  );
}
