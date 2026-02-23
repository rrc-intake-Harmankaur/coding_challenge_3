import { db } from '../../../config/firebaseConfig';

export const createDocument = async <T>(
	collectionName: string,
	data: T
): Promise<T & { id: string }> => {
	const docRef = await db.collection(collectionName).add(data as any);
	return {
		...(data as T),
		id: docRef.id,
	};
};

export const getAllDocuments = async <T>(
	collectionName: string
): Promise<T[]> => {
	const snapshot = await db.collection(collectionName).get();

	return snapshot.docs.map((doc: any) => ({
		id: doc.id,
		...(doc.data() as T),
	})) as T[];
};

export const getDocumentById = async <T>(
	collectionName: string,
	id: string
): Promise<T | null> => {
	const doc = await db.collection(collectionName).doc(id).get();

	if (!doc.exists) {
		return null;
	}

	return {
		id: doc.id,
		...(doc.data() as T),
	} as T;
};

export const updateDocument = async <T>(
	collectionName: string,
	id: string,
	data: Partial<T>
): Promise<T> => {
	const docRef = db.collection(collectionName).doc(id);
	await docRef.update(data);
	const updated = await docRef.get();

	return {
		id: updated.id,
		...(updated.data() as T),
	} as T;
};

export const deleteDocument = async (
	collectionName: string,
	id: string
): Promise<void> => {
	await db.collection(collectionName).doc(id).delete();
};

