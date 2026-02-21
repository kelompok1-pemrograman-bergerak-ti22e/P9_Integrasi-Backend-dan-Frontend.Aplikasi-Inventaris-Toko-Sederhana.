import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Interface untuk tipe data Barang
export interface Barang {
  id?: number;
  nama_barang: string;
  harga: number;
}

@Injectable({
  providedIn: 'root'
})
export class BarangService {
  // Alamat backend (sesuaikan dengan server.js)
  private apiUrl = 'http://localhost:3000/api/barang';

  constructor(private http: HttpClient) {
    console.log('📦 BarangService siap digunakan');
  }

  // GET: Ambil semua barang
  getBarang(): Observable<Barang[]> {
    console.log('📤 GET ke:', this.apiUrl);
    return this.http.get<Barang[]>(this.apiUrl);
  }

  // POST: Tambah barang baru
  tambahBarang(data: Barang): Observable<any> {
    console.log('📤 POST ke:', this.apiUrl, 'Data:', data);
    return this.http.post<any>(this.apiUrl, data);
  }
}