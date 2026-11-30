package com.ituseful.backend.service;

import com.ituseful.backend.domain.MdFile;
import com.ituseful.backend.dto.MdFileDetailResponse;
import com.ituseful.backend.dto.MdFileListResponse;
import com.ituseful.backend.dto.MdFileWriteRequest;
import com.ituseful.backend.exception.MdFileNotFoundException;
import com.ituseful.backend.repository.MdFileRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class MdFileService {

	private final MdFileRepository mdFileRepository;

	public MdFileService(MdFileRepository mdFileRepository) {
		this.mdFileRepository = mdFileRepository;
	}

	@Transactional(readOnly = true)
	public List<MdFileListResponse> list() {
		return mdFileRepository.findSummaries();
	}

	@Transactional(readOnly = true)
	public MdFileDetailResponse get(UUID id) {
		return MdFileDetailResponse.of(find(id));
	}

	@Transactional
	public MdFileDetailResponse create(MdFileWriteRequest request) {
		MdFile file = new MdFile(request.name(), request.content());
		return MdFileDetailResponse.of(mdFileRepository.saveAndFlush(file));
	}

	@Transactional
	public MdFileDetailResponse update(UUID id, MdFileWriteRequest request) {
		MdFile file = find(id);
		file.rewrite(request.name(), request.content());
		mdFileRepository.flush();
		return MdFileDetailResponse.of(file);
	}

	@Transactional
	public void delete(UUID id) {
		mdFileRepository.delete(find(id));
	}

	private MdFile find(UUID id) {
		return mdFileRepository.findById(id).orElseThrow(() -> new MdFileNotFoundException(id));
	}
}
