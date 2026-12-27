import { useAuth } from "../contexts/AuthContext";

export default function ProfileSettingsPage() {
  const { user } = useAuth();

  return (
    <section className="profile-settings">
      <h2>Настройки профиля</h2>
      <dl>
        <div><dt>Имя</dt><dd>{user?.name}</dd></div>
        <div><dt>Email</dt><dd>{user?.email || "Не указан"}</dd></div>
        <div><dt>Тип аккаунта</dt><dd>{user?.role || "Покупатель"}</dd></div>
      </dl>
      <p>Данные профиля сохранены в локальном хранилище этого браузера.</p>
    </section>
  );
}
