window.ACCESS_TOPICS = window.ACCESS_TOPICS || {};

window.ACCESS_TOPICS["the-access-interface-ribbon-navigation-pane-object-types"] = {
  title: "Exploring the Microsoft Access Interface",
  module: "Introduction to Microsoft Access",
  number: 3,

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
      font-size: 28px;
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
      padding: 26px 28px;
      margin-bottom: 18px;
      border: 1px solid #e2e8f0;
    }

    .card-title {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 17px;
      font-weight: 600;
      color: #0f172a;
      margin: 0 0 14px;
    }

    .card-title i {
      font-size: 15px;
      color: #f97316;
      background: #fff7ed;
      width: 32px;
      height: 32px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .card p {
      font-size: 15px;
      color: #475569;
      margin: 0 0 12px;
    }

    .card p:last-child { margin-bottom: 0; }

    /* Interface diagram */
    .interface-diagram {
      border-radius: 12px;
      border: 2px solid #e2e8f0;
      overflow: hidden;
      margin: 16px 0;
      font-family: Inter, sans-serif;
    }

    .interface-diagram .titlebar {
      background: #1e293b;
      color: #94a3b8;
      font-size: 12px;
      padding: 8px 14px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .interface-diagram .titlebar span { color: white; font-weight: 500; }

    .interface-layout {
      display: grid;
      grid-template-rows: auto auto 1fr auto;
      background: #f8fafc;
      min-height: 260px;
    }

    /* Ribbon bar */
    .ribbon-bar {
      background: #fff;
      border-bottom: 1px solid #e2e8f0;
      padding: 0 10px;
    }

    .ribbon-tabs {
      display: flex;
      gap: 2px;
      padding: 8px 0 0;
    }

    .ribbon-tab {
      padding: 6px 14px;
      font-size: 12px;
      border-radius: 6px 6px 0 0;
      cursor: default;
      color: #64748b;
      font-weight: 500;
    }

    .ribbon-tab.active {
      background: #fff7ed;
      color: #ea580c;
      border: 1px solid #fed7aa;
      border-bottom: none;
      font-weight: 600;
    }

    .ribbon-tab.contextual {
      background: #ecfdf5;
      color: #15803d;
      border: 1px solid #bbf7d0;
      border-bottom: none;
      font-weight: 600;
    }

    .ribbon-actions {
      display: flex;
      align-items: center;
      gap: 18px;
      padding: 8px 4px 10px;
      border-top: 1px solid #f1f5f9;
      flex-wrap: wrap;
    }

    .ribbon-group {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3px;
    }

    .ribbon-btn {
      background: #f1f5f9;
      border-radius: 6px;
      padding: 4px 10px;
      font-size: 11px;
      color: #334155;
      white-space: nowrap;
    }

    .ribbon-btn.save-btn {
      background: #fff7ed;
      color: #ea580c;
      border: 1px solid #fed7aa;
      font-weight: 600;
    }

    .ribbon-label {
      font-size: 10px;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    /* Body: nav + table */
    .interface-body {
      display: grid;
      grid-template-columns: 140px 1fr;
      border-top: 1px solid #e2e8f0;
      min-height: 180px;
    }

    .nav-pane {
      background: #f8fafc;
      border-right: 1px solid #e2e8f0;
      padding: 10px 8px;
    }

    .nav-pane-header {
      font-size: 11px;
      font-weight: 700;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      padding: 0 4px 8px;
      border-bottom: 1px solid #e2e8f0;
      margin-bottom: 8px;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 5px 6px;
      border-radius: 6px;
      font-size: 12px;
      color: #475569;
    }

    .nav-item.active {
      background: #fff7ed;
      color: #ea580c;
      font-weight: 600;
    }

    .nav-item i { font-size: 11px; }

    .table-area {
      padding: 12px;
    }

    .table-tab {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: white;
      border: 1px solid #e2e8f0;
      border-bottom: none;
      border-radius: 6px 6px 0 0;
      padding: 5px 14px;
      font-size: 12px;
      font-weight: 600;
      color: #334155;
      margin-bottom: -1px;
    }

    .mini-table {
      width: 100%;
      border-collapse: collapse;
      border: 1px solid #e2e8f0;
      border-radius: 0 6px 6px 6px;
      overflow: hidden;
      font-size: 12px;
    }

    .mini-table thead { background: #f1f5f9; }
    .mini-table th {
      padding: 7px 12px;
      text-align: left;
      color: #64748b;
      font-weight: 600;
      border-right: 1px solid #e2e8f0;
    }

    .mini-table td {
      padding: 6px 12px;
      border-bottom: 1px solid #f1f5f9;
      border-right: 1px solid #f1f5f9;
      color: #334155;
      background: white;
    }

    .mini-table .click-to-add {
      background: #eff6ff;
      color: #3b82f6;
      font-style: italic;
    }

    /* Status bar */
    .status-bar {
      background: #f1f5f9;
      border-top: 1px solid #e2e8f0;
      padding: 6px 14px;
      display: flex;
      align-items: center;
      gap: 16px;
      font-size: 11px;
      color: #64748b;
    }

    .record-nav {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .record-nav button {
      background: #e2e8f0;
      border: none;
      border-radius: 3px;
      width: 20px;
      height: 20px;
      font-size: 9px;
      color: #475569;
      cursor: default;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .record-nav input {
      width: 28px;
      text-align: center;
      border: 1px solid #cbd5e1;
      border-radius: 3px;
      font-size: 11px;
      padding: 2px 4px;
      background: white;
    }

    /* Label callouts */
    .callout-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 10px;
      margin-top: 16px;
    }

    .callout {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 14px;
    }

    .callout-num {
      background: #f97316;
      color: white;
      font-size: 12px;
      font-weight: 700;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .callout h4 {
      font-size: 13px;
      font-weight: 600;
      color: #0f172a;
      margin: 0 0 4px;
    }

    .callout p {
      font-size: 13px;
      color: #64748b;
      margin: 0;
      line-height: 1.5;
    }

    /* Tabs breakdown */
    .tab-list {
      display: grid;
      gap: 10px;
      margin-top: 14px;
    }

    .tab-item {
      display: flex;
      gap: 14px;
      align-items: flex-start;
      padding: 14px 16px;
      border-radius: 10px;
      border: 1px solid #e2e8f0;
      background: #fafafa;
    }

    .tab-badge {
      font-size: 12px;
      font-weight: 700;
      padding: 4px 12px;
      border-radius: 999px;
      white-space: nowrap;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .tab-badge.home     { background: #dbeafe; color: #1d4ed8; }
    .tab-badge.create   { background: #f0fdf4; color: #15803d; }
    .tab-badge.ext      { background: #faf5ff; color: #7c3aed; }
    .tab-badge.tools    { background: #fff7ed; color: #c2410c; }
    .tab-badge.tf       { background: #ecfdf5; color: #0d9488; }
    .tab-badge.table    { background: #fef9c3; color: #a16207; }

    .tab-item p {
      font-size: 14px;
      color: #475569;
      margin: 0;
      line-height: 1.5;
    }

    /* Views side by side */
    .views-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-top: 16px;
    }

    @media (max-width: 500px) {
      .views-grid { grid-template-columns: 1fr; }
    }

    .view-card {
      border-radius: 10px;
      border: 1px solid #e2e8f0;
      overflow: hidden;
    }

    .view-card-header {
      padding: 10px 14px;
      font-size: 13px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .view-card-header.datasheet { background: #eff6ff; color: #1d4ed8; }
    .view-card-header.design    { background: #fff7ed; color: #c2410c; }

    .view-card-body {
      padding: 12px 14px;
      background: white;
      font-size: 13px;
      color: #475569;
      line-height: 1.6;
    }

    /* Note */
    .note {
      background: #fff7ed;
      border-left: 3px solid #f97316;
      border-radius: 0 8px 8px 0;
      padding: 13px 16px;
      font-size: 14px;
      color: #7c3b12;
      margin-top: 14px;
    }

    /* Warning */
    .warning {
      background: #fef2f2;
      border-left: 3px solid #ef4444;
      border-radius: 0 8px 8px 0;
      padding: 13px 16px;
      font-size: 14px;
      color: #991b1b;
      margin-top: 14px;
    }

    /* Practice */
    .practice {
      background: #0f172a;
      color: white;
      border-radius: 14px;
      padding: 26px 28px;
      margin-top: 18px;
    }

    .practice h3 {
      font-size: 16px;
      font-weight: 600;
      margin: 0 0 10px;
      color: white;
    }

    .practice p { font-size: 14px; color: #94a3b8; margin: 0 0 12px; }

    .practice ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: grid;
      gap: 8px;
    }

    .practice li {
      font-size: 14px;
      color: #cbd5e1;
      display: flex;
      align-items: flex-start;
      gap: 10px;
      line-height: 1.5;
    }

    .practice li i { color: #fb923c; font-size: 14px; margin-top: 3px; flex-shrink: 0; }

  </style>

  <div class="lesson">

    <div class="lesson-hero">
      <div class="lesson-badge">
        <i class="fa-solid fa-book-open"></i>
        Lesson 3 · Introduction to Microsoft Access
      </div>
      <h1>Exploring the MS Access Interface</h1>
      <p>Before you can build a database, you need to know your way around. This lesson walks you through every important part of the Access screen — so nothing catches you off guard.</p>
    </div>


    <!-- Interface overview diagram -->
    <div class="card">

      <div class="card-title">
        <i class="fa-solid fa-display"></i>
        The Access screen at a glance
      </div>

      <p>When you open a table in Microsoft Access, this is what you see. Every section has a job — and you will use all of them.</p>

      <div class="interface-diagram">
        <div class="titlebar">
          <i class="fa-solid fa-circle" style="color:#ef4444; font-size:9px;"></i>
          <i class="fa-solid fa-circle" style="color:#f59e0b; font-size:9px;"></i>
          <i class="fa-solid fa-circle" style="color:#22c55e; font-size:9px;"></i>
          &nbsp;<span>Database1 : Database — Access</span>
        </div>
        <div class="interface-layout">

          <!-- Ribbon -->
          <div class="ribbon-bar">
            <div class="ribbon-tabs">
              <div class="ribbon-tab">File</div>
              <div class="ribbon-tab active">Home</div>
              <div class="ribbon-tab">Create</div>
              <div class="ribbon-tab">External Data</div>
              <div class="ribbon-tab">Database Tools</div>
              <div class="ribbon-tab contextual">Table Fields</div>
              <div class="ribbon-tab contextual">Table</div>
            </div>
            <div class="ribbon-actions">
              <div class="ribbon-group">
                <div class="ribbon-btn">View ▾</div>
                <div class="ribbon-label">Views</div>
              </div>
              <div class="ribbon-group">
                <div class="ribbon-btn save-btn"><i class="fa-solid fa-floppy-disk"></i> Save</div>
                <div class="ribbon-label">Records</div>
              </div>
              <div class="ribbon-group">
                <div class="ribbon-btn">New</div>
                <div class="ribbon-label">Records</div>
              </div>
              <div class="ribbon-group">
                <div class="ribbon-btn">Delete</div>
                <div class="ribbon-label">Records</div>
              </div>
              <div class="ribbon-group">
                <div class="ribbon-btn">Filter</div>
                <div class="ribbon-label">Sort & Filter</div>
              </div>
              <div class="ribbon-group">
                <div class="ribbon-btn">Find</div>
                <div class="ribbon-label">Find</div>
              </div>
            </div>
          </div>

          <!-- Body -->
          <div class="interface-body">
            <div class="nav-pane">
              <div class="nav-pane-header">All Access</div>
              <div style="font-size:11px; color:#94a3b8; padding: 2px 4px 6px; font-weight:600; text-transform:uppercase; letter-spacing:0.04em;">Tables</div>
              <div class="nav-item active"><i class="fa-solid fa-table"></i> Table1</div>
              <div class="nav-item"><i class="fa-solid fa-table"></i> Table2</div>
            </div>
            <div class="table-area">
              <div class="table-tab"><i class="fa-solid fa-table" style="color:#f97316; font-size:11px;"></i> Table1</div>
              <table class="mini-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Surname</th>
                    <th>Age</th>
                    <th class="click-to-add">Click to Add</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>1</td><td>Thabo</td><td>Mokoena</td><td>14</td><td></td></tr>
                  <tr><td>2</td><td>Sarah</td><td>Dlamini</td><td>15</td><td></td></tr>
                  <tr><td style="color:#94a3b8;">*</td><td></td><td></td><td></td><td></td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Status bar -->
          <div class="status-bar">
            <span>Record:</span>
            <div class="record-nav">
              <button>|◀</button>
              <button>◀</button>
              <input value="1" readonly />
              <span>of 2</span>
              <button>▶</button>
              <button>▶|</button>
              <button>*</button>
            </div>
            <span>No Filter</span>
            <span style="margin-left:auto;">Datasheet View</span>
          </div>

        </div>
      </div>

      <div class="callout-grid">
        <div class="callout">
          <div class="callout-num">1</div>
          <div>
            <h4>The Ribbon</h4>
            <p>The toolbar at the top with all the tabs and buttons you click to do things.</p>
          </div>
        </div>
        <div class="callout">
          <div class="callout-num">2</div>
          <div>
            <h4>Navigation Pane</h4>
            <p>The panel on the left that lists all your tables and other objects.</p>
          </div>
        </div>
        <div class="callout">
          <div class="callout-num">3</div>
          <div>
            <h4>Table Area</h4>
            <p>The main space where your table opens and you enter or view data.</p>
          </div>
        </div>
        <div class="callout">
          <div class="callout-num">4</div>
          <div>
            <h4>Status Bar</h4>
            <p>The bar at the bottom showing which record you are on and which view is active.</p>
          </div>
        </div>
      </div>

    </div>


    <!-- The Ribbon & Tabs -->
    <div class="card">

      <div class="card-title">
        <i class="fa-solid fa-rectangle-list"></i>
        The Ribbon &amp; its tabs
      </div>

      <p>The Ribbon is the wide toolbar running across the top of the screen. It is split into <strong>tabs</strong> — and each tab shows a different set of buttons depending on what you are trying to do.</p>

      <p>You do not need to memorise every button. You just need to know which tab to click when you need something.</p>

      <div class="tab-list">

        <div class="tab-item">
          <div class="tab-badge home">Home</div>
          <p>Your main tab. Use it for everyday tasks — sorting, filtering, finding records, copying and pasting, and formatting text inside your table. This is where you will spend most of your time.</p>
        </div>

        <div class="tab-item">
          <div class="tab-badge create">Create</div>
          <p>Use this tab when you want to build something new — a new table, a form, a query, or a report. If you are starting from scratch, come here first.</p>
        </div>

        <div class="tab-item">
          <div class="tab-badge ext">External Data</div>
          <p>Used to bring data in from outside Access — like importing an Excel spreadsheet — or to export your Access data to another format. Beginners rarely need this tab.</p>
        </div>

        <div class="tab-item">
          <div class="tab-badge tools">Database Tools</div>
          <p>Advanced settings for your database — like creating relationships between tables. You will use this tab once you are comfortable with the basics.</p>
        </div>

        <div class="tab-item">
          <div class="tab-badge tf">Table Fields</div>
          <p>This tab only appears when a table is open. It lets you add, rename, and set the data type of your fields — for example, deciding whether a field stores text or numbers.</p>
        </div>

        <div class="tab-item">
          <div class="tab-badge table">Table</div>
          <p>Also only visible when a table is open. It contains options for the whole table, like hiding columns or freezing a column so it stays visible when you scroll.</p>
        </div>

      </div>

      <div class="note">
        <strong>Table Fields</strong> and <strong>Table</strong> are called <em>contextual tabs</em> — they only appear when you open a table. They disappear when you close it. This is normal.
      </div>

    </div>


    <!-- The Save Button -->
    <div class="card">

      <div class="card-title">
        <i class="fa-solid fa-floppy-disk"></i>
        The Save button — and when to use it
      </div>

      <p>The Save button looks like a small floppy disk icon. You will find it in two places: in the top-left corner of the screen (the Quick Access Toolbar), and inside the <strong>Home</strong> tab under the Records group.</p>

      <p>In Access, saving works slightly differently from Word or Excel. Here is what you need to know:</p>

      <div class="tab-list">
        <div class="tab-item">
          <div class="tab-badge home" style="background:#dcfce7; color:#15803d;">Data</div>
          <p><strong>Records save automatically</strong> when you move to the next row. If you type a learner's details and press Enter or click another row, Access saves that record for you — you do not need to click Save.</p>
        </div>
        <div class="tab-item">
          <div class="tab-badge home" style="background:#fef9c3; color:#a16207;">Structure</div>
          <p><strong>Table structure must be saved manually.</strong> If you add a new field, rename a field, or change a data type, you must click Save — otherwise Access will ask you when you close the table.</p>
        </div>
      </div>

      <div class="warning">
        Always save after making changes to your table's design. If you close the table without saving, Access will ask if you want to save — always click <strong>Yes</strong>.
      </div>

    </div>


    <!-- Navigation Pane -->
    <div class="card">

      <div class="card-title">
        <i class="fa-solid fa-sidebar"></i>
        The Navigation Pane
      </div>

      <p>The panel on the left side of the screen is called the <strong>Navigation Pane</strong>. It lists everything inside your database — your tables, queries, forms, and reports — all in one place.</p>

      <p>When you are a beginner, you will mainly see your tables listed here under the heading <em>"Tables"</em>. To open any table, simply <strong>double-click</strong> its name in the Navigation Pane and it will open in the table area.</p>

      <div class="note">
        If the Navigation Pane disappears, click the small arrow <strong>&laquo;</strong> at the top of the pane to collapse it, or <strong>&raquo;</strong> to expand it again. It has not been deleted — it is just hidden.
      </div>

    </div>


    <!-- Table area -->
    <div class="card">

      <div class="card-title">
        <i class="fa-solid fa-table"></i>
        The Table Area
      </div>

      <p>The large space in the middle of the screen is where your table opens. This is where you can see all your records and fields, type in new data, and edit existing entries.</p>

      <p>When a table is open, you will notice a <strong>tab</strong> at the top of the table area with the table's name on it — just like tabs in a browser. If you open multiple tables, each one gets its own tab and you can click between them.</p>

      <p>You will also notice a column called <strong>"Click to Add"</strong> — this is how Access tells you there is space to add another field. Click it and choose the data type for your new field.</p>

      <div class="note">
        The very first column is always called <strong>ID</strong>. Access creates this automatically. It gives each record a unique number so that no two records are ever confused for each other. Leave this column alone — Access manages it for you.
      </div>

    </div>


    <!-- Datasheet vs Design View -->
    <div class="card">

      <div class="card-title">
        <i class="fa-solid fa-eye"></i>
        Two views: Datasheet View vs Design View
      </div>

      <p>Every table in Access can be looked at in two different ways — called <strong>views</strong>. You switch between them using the <strong>View</strong> button on the far left of the Home tab, or from the bottom-right corner of the screen.</p>

      <div class="views-grid">

        <div class="view-card">
          <div class="view-card-header datasheet">
            <i class="fa-solid fa-table-cells"></i>
            Datasheet View
          </div>
          <div class="view-card-body">
            This is the view you see by default — your data displayed in rows and columns, like a spreadsheet. Use this view when you want to <strong>enter, edit, or read records</strong>. This is where your data lives.
          </div>
        </div>

        <div class="view-card">
          <div class="view-card-header design">
            <i class="fa-solid fa-pen-ruler"></i>
            Design View
          </div>
          <div class="view-card-body">
            This view shows you the <strong>structure</strong> of your table — the field names, their data types, and descriptions. Use this view when you want to <strong>build or change the table itself</strong>, not the data inside it.
          </div>
        </div>

      </div>

      <div class="note">
        A simple way to remember it: <strong>Datasheet View</strong> is for working with your data. <strong>Design View</strong> is for working with your table's structure. You will switch between the two often.
      </div>

    </div>


    <!-- Practice -->
    <div class="practice">

      <h3><i class="fa-solid fa-pencil" style="color:#fb923c; margin-right:8px;"></i>Practice Task</h3>
      <p>Open Microsoft Access and explore the interface using what you just learned:</p>

      <ul>
        <li><i class="fa-solid fa-circle-dot"></i> Click through each Ribbon tab and notice how the buttons change. Which tab has the Filter button? Which tab lets you create a new table?</li>
        <li><i class="fa-solid fa-circle-dot"></i> Open a table by double-clicking its name in the Navigation Pane.</li>
        <li><i class="fa-solid fa-circle-dot"></i> Switch to Design View. What do you see? Switch back to Datasheet View.</li>
        <li><i class="fa-solid fa-circle-dot"></i> Add a new record in Datasheet View, then move to the next row. Did Access save it automatically?</li>
        <li><i class="fa-solid fa-circle-dot"></i> Find the Save button. Is it in the top-left corner and on the Ribbon?</li>
      </ul>

    </div>

  </div>

  `
};