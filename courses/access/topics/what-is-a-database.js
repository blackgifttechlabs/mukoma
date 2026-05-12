window.ACCESS_TOPICS = window.ACCESS_TOPICS || {};

window.ACCESS_TOPICS["what-is-a-database"] = {
  title: "What is a Database?",
  module: "Introduction to Microsoft Access",
  number: 1,

  html: `

  <style>

    .lesson {
      font-family: Inter, sans-serif;
      color: #1e293b;
      line-height: 1.7;
      max-width: 820px;
    }

    .lesson-hero {
      background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
      border-radius: 16px;
      padding: 32px 36px;
      color: white;
      margin-bottom: 24px;
    }

    .lesson-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(255,255,255,0.15);
      border: 1px solid rgba(255,255,255,0.2);
      padding: 6px 14px;
      border-radius: 999px;
      font-size: 13px;
      margin-bottom: 14px;
    }

    .lesson-hero h1 {
      font-size: 30px;
      margin: 0 0 10px;
      font-weight: 700;
      letter-spacing: -0.5px;
    }

    .lesson-hero p {
      font-size: 15px;
      opacity: 0.92;
      margin: 0;
      max-width: 620px;
    }

    .card {
      background: #ffffff;
      border-radius: 14px;
      padding: 28px 30px;
      margin-bottom: 20px;
      border: 1px solid #e2e8f0;
    }

    .card-title {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 18px;
      font-weight: 600;
      color: #0f172a;
      margin: 0 0 16px;
    }

    .card-title i {
      font-size: 16px;
      color: #f97316;
      background: #fff7ed;
      width: 34px;
      height: 34px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .card p {
      font-size: 15px;
      color: #475569;
      margin: 0 0 14px;
    }

    .card p:last-child { margin-bottom: 0; }

    /* Register table */
    .register-wrap {
      overflow-x: auto;
      border-radius: 10px;
      border: 1px solid #e2e8f0;
      margin: 18px 0;
    }

    .register-table {
      width: 100%;
      border-collapse: collapse;
      min-width: 360px;
    }

    .register-table thead {
      background: linear-gradient(135deg, #f97316, #ea580c);
      color: white;
    }

    .register-table th {
      padding: 12px 18px;
      text-align: left;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.03em;
    }

    .register-table td {
      padding: 11px 18px;
      border-bottom: 1px solid #f1f5f9;
      color: #334155;
      font-size: 14px;
      background: white;
    }

    .register-table tbody tr:hover td { background: #fff7ed; }

    /* Row/column callout labels */
    .label-row {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      font-weight: 500;
      margin-bottom: 8px;
    }

    .tag {
      display: inline-block;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
    }

    .tag-row { background: #fff7ed; color: #c2410c; }
    .tag-col { background: #eff6ff; color: #1d4ed8; }
    .tag-data { background: #f0fdf4; color: #15803d; }

    .explain-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 12px;
      margin-top: 18px;
    }

    .explain-item {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 16px;
    }

    .explain-item .etag { margin-bottom: 8px; }
    .explain-item p { font-size: 13px; color: #64748b; margin: 0; }

    /* Image block */
    .img-block {
      margin: 18px 0;
      border-radius: 10px;
      overflow: hidden;
      border: 1px solid #e2e8f0;
    }

    .img-block img {
      width: 100%;
      display: block;
    }

    .img-caption {
      font-size: 12px;
      color: #94a3b8;
      padding: 8px 14px;
      background: #f8fafc;
      border-top: 1px solid #e2e8f0;
    }

    /* Paper vs Database comparison */
    .compare-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
      margin-top: 16px;
    }

    @media (max-width: 500px) {
      .compare-grid { grid-template-columns: 1fr; }
    }

    .compare-item {
      border-radius: 10px;
      padding: 18px;
      border: 1px solid #e2e8f0;
    }

    .compare-item.paper { background: #f8fafc; }
    .compare-item.digital { background: #fff7ed; border-color: #fdba74; }

    .compare-item h4 {
      font-size: 14px;
      font-weight: 600;
      margin: 0 0 12px;
      color: #0f172a;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .compare-item ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .compare-item li {
      font-size: 13px;
      color: #64748b;
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .compare-item.paper li i { color: #f43f5e; }
    .compare-item.digital li i { color: #16a34a; }

    /* Highlight note */
    .note {
      background: #fff7ed;
      border-left: 3px solid #f97316;
      border-radius: 0 8px 8px 0;
      padding: 14px 18px;
      font-size: 14px;
      color: #7c3b12;
      margin-top: 16px;
    }

    /* Where Access comes in */
    .access-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 12px;
      margin-top: 16px;
    }

    .access-item {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 16px;
      text-align: center;
    }

    .access-item i {
      font-size: 20px;
      color: #f97316;
      display: block;
      margin-bottom: 8px;
    }

    .access-item h4 {
      font-size: 13px;
      font-weight: 600;
      color: #0f172a;
      margin: 0 0 4px;
    }

    .access-item p {
      font-size: 12px;
      color: #64748b;
      margin: 0;
    }

    /* Practice */
    .practice {
      background: #0f172a;
      color: white;
      border-radius: 14px;
      padding: 28px 30px;
      margin-top: 20px;
    }

    .practice h3 {
      font-size: 17px;
      font-weight: 600;
      margin: 0 0 10px;
      color: white;
    }

    .practice p { font-size: 14px; color: #94a3b8; margin: 0 0 14px; }

    .practice ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 10px;
    }

    .practice li {
      font-size: 13px;
      color: #cbd5e1;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .practice li i { color: #fb923c; font-size: 14px; }

  </style>

  <div class="lesson">

    <div class="lesson-hero">
      <div class="lesson-badge">
        <i class="fa-solid fa-book-open"></i>
        Lesson 1 · Introduction to Microsoft Access
      </div>
      <h1>What is a Database?</h1>
      <p>Before you open MS Access, you need to understand what a database is — and you already know one without realising it.</p>
    </div>


    <!-- Section 1: The register -->
    <div class="card">

      <div class="card-title">
        <i class="fa-solid fa-school"></i>
        Start with something you already know
      </div>

      <p>Think back to school. Your teacher writes down the names of every learner in the class — a simple list on paper. It looks like this:</p>

      <div class="register-wrap">
        <table class="register-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Surname</th>
              <th>Age</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Thabo</td><td>Mokoena</td><td>14</td></tr>
            <tr><td>Sarah</td><td>Dlamini</td><td>15</td></tr>
            <tr><td>Ryan</td><td>Pillay</td><td>14</td></tr>
            <tr><td>Lerato</td><td>Sithole</td><td>14</td></tr>
          </tbody>
        </table>
      </div>

      <p>That list is already a database — it stores information in an organised way. But before we call it that, you need to understand exactly how it is structured.</p>

    </div>


    <!-- Section 2: Rows and Columns -->
    <div class="card">

      <div class="card-title">
        <i class="fa-solid fa-table-cells"></i>
        Rows, Columns, and Data — explained
      </div>

      <p>Every list or table you will ever work with in MS Access is built from three things:</p>

      <div class="explain-grid">

        <div class="explain-item">
          <div class="etag"><span class="tag tag-col">Column</span></div>
          <p>Runs <strong>top to bottom</strong>. Each column stores one type of information — like "Name" or "Age". Think of it as a category heading.</p>
        </div>

        <div class="explain-item">
          <div class="etag"><span class="tag tag-row">Row</span></div>
          <p>Runs <strong>left to right</strong>. Each row is one complete record — one learner, one customer, one product. Every row belongs to one person or thing.</p>
        </div>

        <div class="explain-item">
          <div class="etag"><span class="tag tag-data">Data</span></div>
          <p>The actual information inside each cell — a name, a number, a date. This is what you are storing and managing.</p>
        </div>

      </div>

      <div class="img-block">
        <img src="images/msaccess/colrows.png" alt="Diagram showing rows and columns in a table" />
        <div class="img-caption">The highlighted areas show how rows run across and columns run down in a table.</div>
      </div>

      <div class="note">
        <strong>Quick way to remember it:</strong> Columns are like the pillars of a building — they stand tall and straight. Rows are like the floors — they go across.
      </div>

    </div>


    <!-- Section 3: Why is it called a database -->
    <div class="card">

      <div class="card-title">
        <i class="fa-solid fa-circle-question"></i>
        So why is it called a database?
      </div>

      <p>When your teacher wrote that list on paper, it worked fine for 20 learners. But imagine a school with 1 000 learners, or a hospital with 50 000 patients. Paper cannot keep up.</p>

      <p>So people moved that same idea — the organised list — onto a computer. And when organised information is stored on a computer in a structured way, it is called a <strong>database</strong>. The word "base" simply means a central place where information is kept.</p>

      <div class="compare-grid">

        <div class="compare-item paper">
          <h4><i class="fa-solid fa-file-lines"></i> Paper records</h4>
          <ul>
            <li><i class="fa-solid fa-xmark"></i> Slow to search</li>
            <li><i class="fa-solid fa-xmark"></i> Easy to lose or damage</li>
            <li><i class="fa-solid fa-xmark"></i> Hard to update</li>
            <li><i class="fa-solid fa-xmark"></i> Takes physical space</li>
          </ul>
        </div>

        <div class="compare-item digital">
          <h4><i class="fa-solid fa-database"></i> Computer database</h4>
          <ul>
            <li><i class="fa-solid fa-check"></i> Search in seconds</li>
            <li><i class="fa-solid fa-check"></i> Safe and backed up</li>
            <li><i class="fa-solid fa-check"></i> Easy to update</li>
            <li><i class="fa-solid fa-check"></i> Stores thousands of records</li>
          </ul>
        </div>

      </div>

      <div class="note">
        The information itself has not changed. What changed is how it is stored — and what you can now do with it.
      </div>

    </div>


    <!-- Section 4: Where MS Access comes in -->
    <div class="card">

      <div class="card-title">
        <i class="fa-solid fa-desktop"></i>
        Where does MS Access come in?
      </div>

      <p>Microsoft Access is a program that lets you build and manage a database — without writing any code. It gives you a visual way to create your tables, enter data, search through records, and produce reports.</p>

      <p>Think of it as the digital version of your teacher's register — but one that can hold thousands of records, find anyone in seconds, and produce a printed report at the click of a button.</p>

      <div class="access-grid">

        <div class="access-item">
          <i class="fa-solid fa-table-list"></i>
          <h4>Tables</h4>
          <p>Store your data in rows and columns</p>
        </div>

        <div class="access-item">
          <i class="fa-solid fa-filter"></i>
          <h4>Queries</h4>
          <p>Search and filter your records</p>
        </div>

        <div class="access-item">
          <i class="fa-solid fa-pen-to-square"></i>
          <h4>Forms</h4>
          <p>A neat screen for entering data</p>
        </div>

        <div class="access-item">
          <i class="fa-solid fa-print"></i>
          <h4>Reports</h4>
          <p>Print your data in a clean layout</p>
        </div>

      </div>

      <p style="margin-top:16px;">You will learn each of these one by one. For now, just know that MS Access is the tool — and a database is what you are building with it.</p>

    </div>


    <!-- Practice -->
    <div class="practice">

      <h3><i class="fa-solid fa-pencil" style="color:#fb923c; margin-right:8px;"></i>Practice activity</h3>
      <p>Think of three places in real life that keep records about people or things. Write down what information each place would store.</p>

      <ul>
        <li><i class="fa-solid fa-school"></i> Schools</li>
        <li><i class="fa-solid fa-hospital"></i> Hospitals</li>
        <li><i class="fa-solid fa-building-columns"></i> Banks</li>
        <li><i class="fa-solid fa-store"></i> Shops</li>
        <li><i class="fa-solid fa-book"></i> Libraries</li>
        <li><i class="fa-solid fa-car"></i> Traffic departments</li>
      </ul>

    </div>

  </div>

  `
};


