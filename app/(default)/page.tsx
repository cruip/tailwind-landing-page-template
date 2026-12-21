export const metadata = {
  title: "ميزان | إدارة أموالك ببساطة",
  description: "تطبيق مالي يساعدك على إدارة المصروفات والادخار وتحقيق أهدافك المالية.",
};

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#f7faf8] pt-28 md:pt-36">
        <div className="absolute right-[-180px] top-[-220px] h-[520px] w-[520px] rounded-full bg-[#dff5e8] blur-[110px]" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-[1fr_520px] lg:pb-28">
          <div className="relative z-10" data-aos="fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dce8e2] bg-white px-3 py-1.5 text-sm font-medium text-[#466157] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#63c78a]" />
              خطط مالية ذكية لكل أهدافك
            </div>
            <h1 className="max-w-xl text-5xl font-bold leading-[1.12] text-[#17372d] sm:text-6xl lg:text-[68px]">
              تحكم بأموالك،<br />
              <span className="text-[#62a786]">وابنِ مستقبلك.</span>
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-8 text-[#66766f]">
              تابع مصروفاتك، خطط لميزانيتك، واضبط ادخارك من مكان واحد بتجربة عربية بسيطة وآمنة.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/signup" className="rounded-xl bg-[#17372d] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(23,55,45,.18)] transition hover:-translate-y-0.5 hover:bg-[#20523f]">
                ابدأ رحلتك مجاناً
              </a>
              <a href="#features" className="rounded-xl border border-[#d7e2dc] bg-white px-6 py-3.5 text-sm font-semibold text-[#17372d] transition hover:border-[#aebfb7]">
                اكتشف المميزات
              </a>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm text-[#718078]">
              <div className="flex -space-x-2 space-x-reverse">
                {["#dfb49b", "#b8c8ba", "#d0a6a0"].map((color, i) => (
                  <div key={i} className="h-8 w-8 rounded-full border-2 border-[#f7faf8]" style={{ backgroundColor: color }} />
                ))}
              </div>
              <span><strong className="text-[#17372d]">+25 ألف</strong> مستخدم يديرون أموالهم بميزان</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px]" data-aos="zoom-y-out" data-aos-delay="150">
            <div className="absolute inset-8 rounded-[40px] bg-[#76bd99]/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[28px] border border-[#dde7e2] bg-[#fdfefd] p-5 shadow-[0_30px_80px_rgba(31,74,59,.16)]">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#8a9992]">الرصيد الحالي</p>
                  <p className="mt-1 text-3xl font-bold text-[#17372d]">18,450 <span className="text-sm font-medium">ر.س</span></p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#edf4f0] text-[#17372d]">•••</div>
              </div>
              <div className="mb-5 flex gap-2">
                <div className="h-16 flex-1 rounded-2xl bg-[#17372d] p-3 text-white">
                  <p className="text-[10px] text-white/65">الدخل هذا الشهر</p>
                  <p className="mt-1 text-sm font-bold">12,800 ر.س</p>
                </div>
                <div className="h-16 flex-1 rounded-2xl bg-[#edf6f1] p-3">
                  <p className="text-[10px] text-[#718078]">المصروفات</p>
                  <p className="mt-1 text-sm font-bold text-[#17372d]">5,240 ر.س</p>
                </div>
              </div>
              <div className="rounded-2xl border border-[#edf1ef] p-4">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-bold text-[#17372d]">إنفاقك الشهري</p>
                  <span className="text-xs text-[#7d8e86]">ديسمبر</span>
                </div>
                <div className="flex h-32 items-end justify-between gap-2" dir="ltr">
                  {[42, 58, 48, 72, 64, 88, 76, 95, 68, 82, 55, 71].map((height, i) => (
                    <div key={i} className="w-full rounded-t-md" style={{ height: `${height}%`, backgroundColor: i === 7 ? "#17372d" : "#d8e9df" }} />
                  ))}
                </div>
                <div className="mt-3 flex justify-between text-[10px] text-[#9aa79f]" dir="ltr">
                  <span>يناير</span><span>يونيو</span><span>ديسمبر</span>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                {[["إضافة", "+"], ["تحويل", "↗"], ["ادخار", "♢"]].map(([label, icon]) => (
                  <div key={label} className="rounded-xl bg-[#f5f8f6] py-3 text-xs font-medium text-[#64766e]">
                    <span className="mb-1 block text-lg text-[#17372d]">{icon}</span>{label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold text-[#62a786]">كل ما تحتاجه في مكان واحد</p>
            <h2 className="mt-3 text-3xl font-bold text-[#17372d] md:text-4xl">قرار مالي أفضل يبدأ برؤية أوضح</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              ["رؤية كاملة", "اجمع حساباتك في لوحة واحدة وافهم أين تذهب أموالك بالضبط.", "◎"],
              ["ميزانية ذكية", "ضع حدوداً للمصروفات واحصل على تنبيهات قبل تجاوزها.", "◫"],
              ["أهداف ادخار", "حدد أهدافك وتتبع تقدمك بخطة بسيطة تناسب دخلك.", "◈"],
            ].map(([title, text, icon]) => (
              <article key={title} className="rounded-3xl border border-[#e7eeea] bg-[#fbfcfb] p-7 transition hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(31,74,59,.08)]">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e8f3ed] text-2xl text-[#3d8063]">{icon}</div>
                <h3 className="mt-6 text-xl font-bold text-[#17372d]">{title}</h3>
                <p className="mt-3 leading-7 text-[#718078]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="security" className="bg-[#17372d] py-20 text-white md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold text-[#91d1aa]">أمان على مستوى البنوك</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">بياناتك المالية ملك لك وحدك</h2>
            <p className="mt-5 max-w-lg leading-8 text-white/65">نستخدم تشفيراً قوياً وإجراءات حماية متقدمة لحفظ بياناتك، من دون مشاركة أو بيع أي معلومات خاصة بك.</p>
            <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">تشفير من الطرفين</div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">حماية متقدمة للحساب</div>
            </div>
          </div>
          <div className="relative mx-auto flex h-72 w-full max-w-md items-center justify-center">
            <div className="absolute h-64 w-64 rounded-full border border-[#91d1aa]/20" />
            <div className="absolute h-48 w-48 rounded-full border border-[#91d1aa]/30" />
            <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-[#91d1aa] shadow-[0_0_80px_rgba(145,209,170,.25)]">
              <svg width="58" height="58" viewBox="0 0 24 24" fill="none"><path d="M7 10V8a5 5 0 0 1 10 0v2M5 10h14v11H5V10Z" stroke="#17372d" strokeWidth="1.5"/><path d="M12 14v3" stroke="#17372d" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-[#f7faf8] py-20 md:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold text-[#17372d] md:text-5xl">ابدأ ببناء عادات مالية أفضل اليوم</h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-[#718078]">جرّب ميزان مجاناً، ولا تحتاج إلى بطاقة ائتمان للبدء.</p>
          <a href="/signup" className="mt-8 inline-flex rounded-xl bg-[#17372d] px-7 py-4 text-sm font-bold text-white shadow-[0_12px_30px_rgba(23,55,45,.16)] transition hover:-translate-y-0.5 hover:bg-[#20523f]">أنشئ حسابك مجاناً</a>
        </div>
      </section>
    </>
  );
}
