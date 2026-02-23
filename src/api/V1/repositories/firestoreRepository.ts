import { db } from '../../../config/firebaseConfig';

// Creates a document, returns the created data with ID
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

// Gets all documents in a collection
export const getAllDocuments = async <T>(
	collectionName: string
): Promise<T[]> => {
	const snapshot = await db.collection(collectionName).get();

	return snapshot.docs.map((doc: any) => ({
		id: doc.id,
		...(doc.data() as T),
	})) as T[];
};

// Gets a document by ID, returns null if not found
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

// Updates a document, returns updated data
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

// Deletes a document
export const deleteDocument = async (
	collectionName: string,
	id: string
): Promise<void> => {
	await db.collection(collectionName).doc(id).delete();
};

