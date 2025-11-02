# Proyek Asisten Virtual Khoiru Ummah

Selamat datang di proyek Asisten Virtual Khoiru Ummah. Proyek ini adalah aplikasi web yang dibangun dengan Next.js dan berfungsi sebagai asisten AI untuk menjawab pertanyaan seputar sekolah Khoiru Ummah. Target audiens utama adalah orang tua murid dan masyarakat umum yang tertarik dengan sekolah.

## Ikhtisar Proyek

Aplikasi ini menyediakan antarmuka chat sederhana di mana pengguna dapat mengajukan pertanyaan dan menerima jawaban yang dihasilkan oleh AI berdasarkan konteks yang telah disediakan. Konteks tersebut berisi informasi lengkap tentang sekolah, mulai dari visi misi, kurikulum, hingga prosedur pendaftaran.

## Tumpukan Teknologi

- **Framework**: Next.js (dengan App Router)
- **Bahasa**: TypeScript
- **UI**: React
- **Styling**: Tailwind CSS
- **Komponen UI**: ShadCN UI
- **Fungsionalitas AI**: Genkit

## Struktur File Penting

Berikut adalah panduan untuk file dan direktori utama dalam proyek ini:

```
src
├── ai
│   ├── flows
│   │   └── answer-question.ts  # Alur Genkit untuk menjawab pertanyaan
│   └── genkit.ts               # Inisialisasi dan konfigurasi Genkit
├── app
│   ├── page.tsx                # Halaman utama yang menampilkan antarmuka asisten
│   ├── layout.tsx              # Layout utama aplikasi
│   ├── globals.css             # Konfigurasi dasar Tailwind & variabel tema
│   ├── actions.ts              # Server Action untuk mengirim pesan ke AI
│   └── school-context.ts       # Berisi data teks (FAQ) sebagai konteks untuk AI
├── components
│   ├── ui                      # Komponen dari ShadCN (Button, Card, dll.)
│   ├── virtual-assistant-page.tsx # Komponen utama yang mengatur state dan logika UI
│   ├── chat-interface.tsx      # Komponen untuk area chat (wadah pesan & input)
│   ├── chat-message.tsx        # Komponen untuk setiap balon pesan (dari user & asisten)
│   ├── chat-input-form.tsx     # Form untuk mengetik dan mengirim pertanyaan
│   └── khoiru-ummah-logo.tsx   # Komponen SVG untuk logo
└── lib
    └── utils.ts                # Utilitas, seperti `cn` untuk menggabungkan class Tailwind
```

## Alur Kerja Aplikasi

1.  **Tampilan Awal**:
    -   Pengguna membuka aplikasi dan akan melihat halaman utama yang didefinisikan di `src/app/page.tsx`.
    -   Halaman ini me-render komponen `<VirtualAssistantPage>` dari `src/components/virtual-assistant-page.tsx`.

2.  **Manajemen State**:
    -   `VirtualAssistantPage` adalah komponen *client* (`'use client'`) yang mengelola state percakapan, termasuk `messages` (daftar pesan) dan `isResponding` (status loading saat AI merespons).
    -   State awal `messages` berisi pesan sambutan dari asisten.

3.  **Pengguna Mengirim Pesan**:
    -   Pengguna mengetik pertanyaan di komponen `ChatInputForm`.
    -   Saat form di-submit, fungsi `handleSendMessage` di `VirtualAssistantPage` dipanggil.
    -   Pesan pengguna ditambahkan ke state `messages` dan sebuah pesan *placeholder* (dengan ikon loading) juga ditambahkan untuk menandakan AI sedang berpikir.

4.  **Interaksi dengan AI (Server Action & Genkit)**:
    -   `handleSendMessage` memanggil Server Action `sendMessage` dari `src/app/actions.ts`.
    -   Di dalam `sendMessage`, data pertanyaan dari pengguna dan konteks dari `src/app/school-context.ts` digabungkan.
    -   Data ini kemudian dikirim ke alur Genkit `answerQuestionFlow` yang ada di `src/ai/flows/answer-question.ts`.
    -   `answerQuestionFlow` menggunakan prompt yang sudah didefinisikan untuk meminta model AI (Gemini) menghasilkan jawaban berdasarkan pertanyaan dan konteks yang diberikan. Prompt ini menginstruksikan AI untuk bertindak sebagai asisten virtual bagi orang tua.

5.  **Menampilkan Respons AI**:
    -   Fungsi `sendMessage` mengembalikan jawaban dari AI.
    -   Di `VirtualAssistantPage`, jawaban tersebut digunakan untuk memperbarui pesan *placeholder* yang sebelumnya ditampilkan sebagai ikon loading.
    -   Antarmuka chat akan otomatis scroll ke bawah untuk menampilkan pesan terbaru.

## Cara Mengembangkan Lebih Lanjut

-   **Mengubah Konteks AI**: Untuk memperbarui atau mengubah informasi yang diketahui AI, edit file `src/app/school-context.ts`.
-   **Mengubah Prompt AI**: Jika Anda ingin mengubah cara AI merespons (misalnya, gaya bahasa atau instruksi khusus), modifikasi `prompt` di dalam file `src/ai/flows/answer-question.ts`.
-   **Menambah Fitur AI**: Untuk fungsionalitas AI baru, buat file alur (flow) baru di `src/ai/flows/` dan panggil dari Server Action yang sesuai di `src/app/actions.ts`.
-   **Mengubah Tampilan**:
    -   Untuk mengubah skema warna, modifikasi variabel CSS di `src/app/globals.css`.
    -   Untuk mengubah tata letak atau komponen, edit file-file yang relevan di `src/components/`.

Proyek ini dirancang untuk menjadi modular dan mudah diperluas. Dengan mengikuti struktur yang ada, AI lain dapat dengan mudah memahami dan melanjutkan pengembangan.
