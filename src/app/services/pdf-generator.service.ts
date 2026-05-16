import { Injectable } from '@angular/core';
import { MedicalReport, Laboratory } from '../models/report.model';

@Injectable({
  providedIn: 'root'
})
export class PdfGeneratorService {
  constructor() {}

  generateReportPDF(report: MedicalReport, laboratory: Laboratory): void {
    const htmlContent = this.generateReportHTML(report, laboratory);
    const patientName = `${report.patientInfo.firstName}_${report.patientInfo.lastName}`;
    const fileName = `Report_${patientName}_${Date.now()}.html`;
    this.downloadHTML(htmlContent, fileName);
  }

  generateReportPrint(report: MedicalReport, laboratory: Laboratory): void {
    const htmlContent = this.generateReportHTML(report, laboratory);
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(htmlContent);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
      }, 500);
    }
  }

  private generateReportHTML(report: MedicalReport, laboratory: Laboratory): string {
    const { patientInfo, tests } = report;
    const patientName = `${patientInfo.patientType} ${patientInfo.firstName}${patientInfo.middleName ? ' ' + patientInfo.middleName : ''} ${patientInfo.lastName}`;

    let testHTML = '';
    tests.forEach((test) => {
      testHTML += `
        <div class="test-section">
          <h3>${test.category}</h3>
          <h4>${test.name}</h4>
          <table class="test-table">
            <thead>
              <tr>
                <th>Test Name</th>
                <th>Observed Values</th>
                <th>Unit</th>
                <th>Reference Intervals</th>
              </tr>
            </thead>
            <tbody>
      `;

      test.subTests.forEach((subTest) => {
        const obsVal = subTest.observedValue || '-';
        const isNumeric = !isNaN(parseFloat(obsVal));
        const refMin = parseFloat(subTest.biologicalReferenceInterval.min);
        const refMax = parseFloat(subTest.biologicalReferenceInterval.max);
        const obsNum = parseFloat(obsVal);
        
        let cellStyle = '';
        if (isNumeric) {
          if (obsNum < refMin) {
            cellStyle = 'style="font-weight: bold; color: #d32f2f;"'; // Bold for below min
          } else if (obsNum > refMax) {
            cellStyle = 'style="color: #f57c00;"'; // Red/orange for above max
          }
        }

        testHTML += `
          <tr>
            <td>
              <strong>${subTest.name}</strong><br/>
              <small>Method: ${subTest.method}</small>
            </td>
            <td ${cellStyle}>${obsVal}</td>
            <td>${subTest.unit}</td>
            <td>${subTest.biologicalReferenceInterval.min} - ${subTest.biologicalReferenceInterval.max}</td>
          </tr>
        `;
      });

      testHTML += `
            </tbody>
          </table>
        </div>
      `;
    });

    const commentsHTML = report.comments ? `
      <div class="comments-section">
        <h3>Comments</h3>
        <div class="comments-box">${report.comments}</div>
      </div>
    ` : '';

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Medical Report - ${patientName}</title>
        <style>
          @page {
            size: A4;
            margin: 1in;
          }

          @media print {
            .header, .footer { display: none !important; }
            body { margin: 0; padding: 0; }
            .page-break { page-break-after: always; }
          }

          body {
            font-family: 'Calibri', Arial, sans-serif;
            line-height: 1.4;
            color: #333;
            margin: 0;
            padding: 0;
          }

          .print-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 3px solid #1a73e8;
            padding-bottom: 15px;
            margin-bottom: 20px;
            page-break-after: avoid;
          }

          .company-logo {
            width: 80px;
            height: 80px;
            background-color: #e8f0fe;
            border-radius: 4px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            color: #1a73e8;
            font-size: 24px;
          }

          .company-info {
            flex: 1;
            text-align: center;
            margin: 0 20px;
          }

          .company-name {
            font-size: 20px;
            font-weight: bold;
            color: #1a73e8;
            margin: 0;
          }

          .company-details {
            font-size: 11px;
            color: #666;
            margin: 5px 0 0 0;
            line-height: 1.3;
          }

          .page-title {
            text-align: right;
            font-size: 12px;
            color: #999;
          }

          .patient-info {
            background-color: #f0f9ff;
            padding: 15px;
            border-left: 4px solid #1a73e8;
            border-radius: 4px;
            margin-bottom: 20px;
            page-break-inside: avoid;
          }

          .patient-info h3 {
            color: #1a73e8;
            margin-top: 0;
            margin-bottom: 10px;
            font-size: 14px;
            border-bottom: 1px solid #d2e3fc;
            padding-bottom: 8px;
          }

          .info-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
          }

          .patient-info-compact {
            display: flex;
            flex-direction: column;
            gap: 8px;
          }

          .info-row {
            display: flex;
            gap: 20px;
            justify-content: space-between;
          }

          .info-item {
            flex: 1;
            font-size: 11px;
            display: flex;
            align-items: center;
            gap: 8px;
          }

          .info-label {
            font-weight: bold;
            color: #1a73e8;
            min-width: 90px;
          }

          .info-value {
            color: #424242;
          }

          .test-section {
            margin: 15px 0 0 0;
            page-break-inside: avoid;
          }

          .test-section h3 {
            color: #1a73e8;
            font-size: 14px;
            margin: 15px 0 5px 0;
            border-bottom: 2px solid #1a73e8;
            padding-bottom: 5px;
          }

          .test-section h4 {
            color: #424242;
            font-size: 12px;
            margin: 0 0 10px 0;
            font-weight: normal;
            font-style: italic;
          }

          .test-table {
            width: 100%;
            border-collapse: collapse;
            margin: 10px 0;
            font-size: 11px;
            page-break-inside: auto;
          }

          .test-table th {
            background-color: #1a73e8;
            color: white;
            padding: 8px;
            text-align: left;
            font-weight: 600;
            border: 1px solid #0d5bde;
          }

          .test-table td {
            padding: 8px;
            border: 1px solid #ddd;
          }

          .test-table tbody tr:nth-child(even) {
            background-color: #f9f9f9;
          }

          .test-table tbody tr:hover {
            background-color: #f0f9ff;
          }

          .comments-section {
            margin: 20px 0;
            page-break-inside: avoid;
          }

          .comments-section h3 {
            color: #1a73e8;
            font-size: 14px;
            margin: 0 0 10px 0;
            border-bottom: 2px solid #1a73e8;
            padding-bottom: 5px;
          }

          .comments-box {
            background-color: #fffbf0;
            padding: 12px;
            border-left: 4px solid #f57c00;
            border-radius: 4px;
            font-size: 11px;
            line-height: 1.5;
            white-space: pre-wrap;
            word-wrap: break-word;
          }

          .signature-section {
            margin-top: 20px;
            border-top: 2px solid #1a73e8;
            padding-top: 20px;
            page-break-inside: avoid;
            break-inside: avoid;
          }

          .signature-section h3 {
            color: #1a73e8;
            font-size: 12px;
            margin-bottom: 30px;
          }

          .signatures {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 40px;
          }

          .signature {
            text-align: center;
          }

          .signature-line {
            border-top: 1px solid #333;
            margin-top: 50px;
            padding-top: 8px;
            font-size: 11px;
            line-height: 1.4;
          }

          /* Container to push signatures to bottom */
          .content-wrapper {
            min-height: calc(100vh - 200px); /* Adjust based on header/footer height */
            display: flex;
            flex-direction: column;
          }

          .main-content {
            flex: 1;
          }

          .signatures-container {
            margin-top: auto;
            page-break-inside: avoid;
            break-inside: avoid;
          }

          .print-footer {
            border-top: 1px solid #ddd;
            margin-top: 30px;
            padding-top: 15px;
            font-size: 10px;
            color: #666;
            text-align: center;
            page-break-before: avoid;
          }

          /* Container to push signatures to bottom of page */
          .page-container {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
          }

          .main-content {
            flex: 1;
          }

          .signatures-at-bottom {
            margin-top: auto;
            page-break-inside: avoid;
            break-inside: avoid;
          }

          .signature-section {
            border-top: 2px solid #1a73e8;
            padding-top: 20px;
            page-break-inside: avoid;
            break-inside: avoid;
          }

          .footer-item {
            margin: 3px 0;
          }

          .footer-divider {
            display: inline-block;
            margin: 0 10px;
            color: #ccc;
          }

          .report-metadata {
            font-size: 9px;
            color: #999;
            text-align: right;
            margin-top: 10px;
          }

          @media (max-width: 768px) {
            .print-header {
              flex-direction: column;
              text-align: center;
            }

            .company-logo {
              margin-bottom: 10px;
            }

            .info-grid {
              grid-template-columns: 1fr;
            }

            .signatures {
              grid-template-columns: 1fr;
            }
          }

          @media print {
            .no-print {
              display: none;
            }
            
            body {
              margin: 0;
              padding: 0;
            }
          }
        </style>
      </head>
      <body>
        <div class="page-container">
          <!-- Header on every page -->
          <div class="print-header">
            <div class="company-logo">📋</div>
            <div class="company-info">
              <div class="company-name">${laboratory.companyName}</div>
              <div class="company-details">
                <div>${laboratory.address}</div>
                <div>Ph: ${laboratory.phoneNumber}<span class="footer-divider">|</span>Email: ${laboratory.email}</div>
              </div>
            </div>
            <div class="page-title">Medical Report</div>
          </div>

          <!-- Main content that can grow -->
          <div class="main-content">
            <!-- Patient Information -->
            <div class="patient-info">
              <h3>PATIENT INFORMATION</h3>
              <div class="patient-info-compact">
                <div class="info-row">
                  <div class="info-item">
                    <span class="info-label">Patient Name:</span>
                    <span class="info-value">${patientName}</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">Age/Gender:</span>
                    <span class="info-value">${patientInfo.age} Yrs / ${patientInfo.gender}</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">Mobile:</span>
                    <span class="info-value">${patientInfo.mobileNumber || 'N/A'}</span>
                  </div>
                </div>
                <div class="info-row">
                  <div class="info-item">
                    <span class="info-label">Vial ID:</span>
                    <span class="info-value">${patientInfo.vialId}</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">Request No:</span>
                    <span class="info-value">${patientInfo.reqNo}</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">Sample Type:</span>
                    <span class="info-value">${patientInfo.sampleType}</span>
                  </div>
                </div>
                <div class="info-row">
                  <div class="info-item">
                    <span class="info-label">Ref. Doctor:</span>
                    <span class="info-value">${patientInfo.refDoctor || 'N/A'}</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">Client:</span>
                    <span class="info-value">${patientInfo.clientName}</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">Collected On:</span>
                    <span class="info-value">${this.formatDate(patientInfo.collectedOn)}</span>
                  </div>
                </div>
                <div class="info-row">
                  <div class="info-item">
                    <span class="info-label">Registered On:</span>
                    <span class="info-value">${this.formatDate(patientInfo.registeredOn)}</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">Reported On:</span>
                    <span class="info-value">${this.formatDate(patientInfo.reportedOn)}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Test Results (starts immediately after patient info) -->
            <div class="test-section">
              <h3>TEST RESULTS</h3>
              ${testHTML}
            </div>

            <!-- Comments (if any) -->
            ${commentsHTML}
          </div>

          <!-- Signatures at bottom of page -->
          <div class="signatures-at-bottom">
            <div class="signature-section">
              <h3>AUTHORIZED BY</h3>
              <div class="signatures">
                <div class="signature">
                  <div class="signature-line">
                    ${laboratory.labManagerName}<br/>
                    ${laboratory.labManagerTitle}<br/>
                    Code: ${laboratory.labManagerCode}
                  </div>
                </div>
                <div class="signature">
                  <div class="signature-line">
                    Dr. ${laboratory.mdName}<br/>
                    ${laboratory.mdTitle}<br/>
                    Code: ${laboratory.mdCode}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="print-footer">
          <div class="footer-item">
            <strong>${laboratory.companyName}</strong>
          </div>
          <div class="footer-item">
            ${laboratory.address}
          </div>
          <div class="footer-item">
            Ph: ${laboratory.phoneNumber} <span class="footer-divider">|</span> Email: ${laboratory.email}
          </div>
          <div class="report-metadata">
            <em>Report Generated: ${new Date().toLocaleString()}</em>
          </div>
        </div>
      </body>
      </html>
    `;

    return html;
  }

  private formatDate(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    const day = String(d.getDate()).padStart(2, '0');
    const month = d.toLocaleString('default', { month: 'short' });
    const year = d.getFullYear();
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${day}-${month}-${year} ${hours}:${minutes}`;
  }

  private downloadHTML(html: string, fileName: string): void {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/html;charset=utf-8,' + encodeURIComponent(html));
    element.setAttribute('download', fileName);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  }
}
