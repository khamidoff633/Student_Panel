import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { Glass } from "../components/ui.jsx";
import { initialTasks } from "../data/mock";

export default function TaskDetail() {
  const { id } = useParams();

  const task = useMemo(() => {
    // localStorage’dagi tasks bo‘lsa o‘shandan ham topib ko‘rish mumkin,
    // ammo hozir demo uchun initial’dan topamiz
    return initialTasks.find((t) => t.id === id);
  }, [id]);

  if (!task) {
    return (
      <Glass className="p-6">
        <div className="text-xl font-bold">Topilmadi</div>
        <div className="mt-2 text-white/60 text-sm">
          Bunday task yo‘q.{" "}
          <Link to="/tasks" className="underline underline-offset-4 hover:text-white">
            Vazifalar
          </Link>
        </div>
      </Glass>
    );
  }

  return (
    <Glass className="p-6">
      <Link to="/tasks" className="text-sm text-white/70 hover:text-white underline underline-offset-4">
        ← ortga
      </Link>

      <div className="mt-4 text-2xl font-bold">{task.title}</div>
      <div className="mt-2 text-sm text-white/70">
        {task.subject} • {task.time} • {task.priority}
      </div>

      <div className="mt-5 rounded-2xl bg-white/10 border border-white/10 p-4 text-white/80">
        {task.desc}
      </div>
    </Glass>
  );
}
