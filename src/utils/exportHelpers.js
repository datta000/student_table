export const exportToCSV = (data, filename = 'students_data.csv') => {
    if (!data || !data.length) return;

    const headers = ['Name', 'Email', 'Age'];
    const rows = data.map(s => [s.name, s.email, s.age]);

    const csvContent = [
        headers.join(','),
        ...rows.map(e => e.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};