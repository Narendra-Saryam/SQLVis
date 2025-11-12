import Papa from 'papaparse';

export function parseCSV(csvText) {
  return new Promise((resolve, reject) => {
    Papa.parse(csvText, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: (results) => {
        resolve(results.data);
      },
      error: (error) => {
        reject(error);
      },
    });
  });
}

export function exportToCSV(data, filename = 'result.csv') {
  const csv = Papa.unparse(data);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

export async function loadSampleData() {
  try {
    const response = await fetch('/sample.csv');
    const csvText = await response.text();
    return await parseCSV(csvText);
  } catch (error) {
    console.error('Error loading sample data:', error);
    return [];
  }
}

export function getColumnHeaders(data) {
  if (data.length === 0) return [];
  return Object.keys(data[0]);
}
