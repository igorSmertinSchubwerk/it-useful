package com.ituseful.backend.exception;

import com.ituseful.backend.dto.ValidationErrorResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.ConstraintViolationException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.servlet.resource.NoResourceFoundException;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.multipart.MultipartException;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.multipart.MaxUploadSizeExceededException;
import org.springframework.web.multipart.support.MissingServletRequestPartException;

import java.net.URI;
import java.time.Instant;
import java.util.List;

@RestControllerAdvice
public class ApiExceptionHandler {

	private static final Logger LOGGER = LoggerFactory.getLogger(ApiExceptionHandler.class);

	@ExceptionHandler(MethodArgumentNotValidException.class)
	ResponseEntity<ProblemDetail> handleValidation(MethodArgumentNotValidException exception, HttpServletRequest request) {
		List<ValidationErrorResponse> violations = exception.getBindingResult().getFieldErrors().stream()
				.map(error -> new ValidationErrorResponse(error.getField(), error.getDefaultMessage()))
				.sorted(java.util.Comparator.comparing(ValidationErrorResponse::field))
				.toList();
		ProblemDetail problem = problem(HttpStatus.BAD_REQUEST, "Validation failed", "validation_failed", request);
		problem.setProperty("errors", violations);
		return ResponseEntity.badRequest().body(problem);
	}

	@ExceptionHandler(ConstraintViolationException.class)
	ResponseEntity<ProblemDetail> handleConstraintViolation(ConstraintViolationException exception, HttpServletRequest request) {
		List<ValidationErrorResponse> violations = exception.getConstraintViolations().stream()
				.map(violation -> new ValidationErrorResponse(violation.getPropertyPath().toString(), violation.getMessage()))
				.sorted(java.util.Comparator.comparing(ValidationErrorResponse::field))
				.toList();
		ProblemDetail problem = problem(HttpStatus.BAD_REQUEST, "Validation failed", "validation_failed", request);
		problem.setProperty("errors", violations);
		return ResponseEntity.badRequest().body(problem);
	}

	@ExceptionHandler({
			HttpMessageNotReadableException.class,
			MethodArgumentTypeMismatchException.class,
			MissingServletRequestPartException.class,
			MissingServletRequestParameterException.class,
			MultipartException.class
	})
	ResponseEntity<ProblemDetail> handleMalformedRequest(Exception exception, HttpServletRequest request) {
		return response(HttpStatus.BAD_REQUEST, "Malformed request", "malformed_request", request);
	}

	@ExceptionHandler(ElementNotFoundException.class)
	ResponseEntity<ProblemDetail> handleNotFound(ElementNotFoundException exception, HttpServletRequest request) {
		return response(HttpStatus.NOT_FOUND, exception.getMessage(), "element_not_found", request);
	}

	@ExceptionHandler(MdFileNotFoundException.class)
	ResponseEntity<ProblemDetail> handleMdFileNotFound(MdFileNotFoundException exception, HttpServletRequest request) {
		return response(HttpStatus.NOT_FOUND, exception.getMessage(), "md_file_not_found", request);
	}

	@ExceptionHandler(HistoryArticleNotFoundException.class)
	ResponseEntity<ProblemDetail> handleHistoryArticleNotFound(
			HistoryArticleNotFoundException exception,
			HttpServletRequest request
	) {
		return response(HttpStatus.NOT_FOUND, exception.getMessage(), "history_article_not_found", request);
	}

	@ExceptionHandler(ArtPictureNotFoundException.class)
	ResponseEntity<ProblemDetail> handleArtPictureNotFound(ArtPictureNotFoundException exception, HttpServletRequest request) {
		return response(HttpStatus.NOT_FOUND, exception.getMessage(), "art_picture_not_found", request);
	}

	@ExceptionHandler(BeerNotFoundException.class)
	ResponseEntity<ProblemDetail> handleBeerNotFound(BeerNotFoundException exception, HttpServletRequest request) {
		return response(HttpStatus.NOT_FOUND, exception.getMessage(), "beer_not_found", request);
	}

	@ExceptionHandler(PlantNotFoundException.class)
	ResponseEntity<ProblemDetail> handlePlantNotFound(PlantNotFoundException exception, HttpServletRequest request) {
		return response(HttpStatus.NOT_FOUND, exception.getMessage(), "plant_not_found", request);
	}

	@ExceptionHandler(PlantCareEntryNotFoundException.class)
	ResponseEntity<ProblemDetail> handlePlantCareEntryNotFound(
			PlantCareEntryNotFoundException exception,
			HttpServletRequest request
	) {
		return response(HttpStatus.NOT_FOUND, exception.getMessage(), "plant_care_entry_not_found", request);
	}

	@ExceptionHandler(PlantNumberTakenException.class)
	ResponseEntity<ProblemDetail> handlePlantNumberTaken(PlantNumberTakenException exception, HttpServletRequest request) {
		return response(HttpStatus.CONFLICT, exception.getMessage(), "plant_number_taken", request);
	}

	@ExceptionHandler(EnglishWordNotFoundException.class)
	ResponseEntity<ProblemDetail> handleEnglishWordNotFound(EnglishWordNotFoundException exception, HttpServletRequest request) {
		return response(HttpStatus.NOT_FOUND, exception.getMessage(), "english_word_not_found", request);
	}

	@ExceptionHandler(ImageNotFoundException.class)
	ResponseEntity<ProblemDetail> handleImageNotFound(ImageNotFoundException exception, HttpServletRequest request) {
		return response(HttpStatus.NOT_FOUND, exception.getMessage(), "image_not_found", request);
	}

	@ExceptionHandler(NoResourceFoundException.class)
	ResponseEntity<ProblemDetail> handleUnknownRoute(NoResourceFoundException exception, HttpServletRequest request) {
		return response(HttpStatus.NOT_FOUND, "The requested route does not exist", "route_not_found", request);
	}

	@ExceptionHandler(AccountExistsException.class)
	ResponseEntity<ProblemDetail> handleAccountExists(AccountExistsException exception, HttpServletRequest request) {
		return response(HttpStatus.CONFLICT, exception.getMessage(), "account_exists", request);
	}

	@ExceptionHandler(AccountNotPendingException.class)
	ResponseEntity<ProblemDetail> handleAccountNotPending(
			AccountNotPendingException exception,
			HttpServletRequest request
	) {
		return response(HttpStatus.CONFLICT, exception.getMessage(), "account_not_pending", request);
	}

	@ExceptionHandler(AccountNotFoundException.class)
	ResponseEntity<ProblemDetail> handleAccountNotFound(AccountNotFoundException exception, HttpServletRequest request) {
		return response(HttpStatus.NOT_FOUND, exception.getMessage(), "account_not_found", request);
	}

	@ExceptionHandler(InvitationNotFoundException.class)
	ResponseEntity<ProblemDetail> handleInvitationNotFound(
			InvitationNotFoundException exception,
			HttpServletRequest request
	) {
		return response(HttpStatus.NOT_FOUND, exception.getMessage(), "invitation_not_found", request);
	}

	@ExceptionHandler(InvitationInvalidException.class)
	ResponseEntity<ProblemDetail> handleInvitationInvalid(
			InvitationInvalidException exception,
			HttpServletRequest request
	) {
		return response(HttpStatus.BAD_REQUEST, exception.getMessage(), "invitation_invalid", request);
	}

	@ExceptionHandler(PasswordRejectedException.class)
	ResponseEntity<ProblemDetail> handlePasswordRejected(
			PasswordRejectedException exception,
			HttpServletRequest request
	) {
		ProblemDetail problem = problem(HttpStatus.BAD_REQUEST, exception.getMessage(), "password_rejected", request);
		problem.setProperty("violation", exception.getViolation());
		return ResponseEntity.badRequest().body(problem);
	}

	@ExceptionHandler(LastAdminException.class)
	ResponseEntity<ProblemDetail> handleLastAdmin(LastAdminException exception, HttpServletRequest request) {
		return response(HttpStatus.CONFLICT, exception.getMessage(), "last_admin", request);
	}

	@ExceptionHandler(AccountNotDisabledException.class)
	ResponseEntity<ProblemDetail> handleAccountNotDisabled(AccountNotDisabledException exception, HttpServletRequest request) {
		return response(HttpStatus.CONFLICT, exception.getMessage(), "account_not_disabled", request);
	}

	@ExceptionHandler(CurrentPasswordIncorrectException.class)
	ResponseEntity<ProblemDetail> handleCurrentPasswordIncorrect(CurrentPasswordIncorrectException exception, HttpServletRequest request) {
		return response(HttpStatus.BAD_REQUEST, exception.getMessage(), "current_password_incorrect", request);
	}

	@ExceptionHandler(PasswordResetInvalidException.class)
	ResponseEntity<ProblemDetail> handlePasswordResetInvalid(PasswordResetInvalidException exception, HttpServletRequest request) {
		return response(HttpStatus.BAD_REQUEST, exception.getMessage(), "reset_invalid", request);
	}

	@ExceptionHandler(InvalidImageException.class)
	ResponseEntity<ProblemDetail> handleInvalidImage(InvalidImageException exception, HttpServletRequest request) {
		return response(HttpStatus.BAD_REQUEST, exception.getMessage(), "invalid_image", request);
	}

	@ExceptionHandler(DuplicateSlugException.class)
	ResponseEntity<ProblemDetail> handleDuplicateSlug(DuplicateSlugException exception, HttpServletRequest request) {
		return response(HttpStatus.CONFLICT, exception.getMessage(), "duplicate_slug", request);
	}

	@ExceptionHandler(DuplicateImageOrderException.class)
	ResponseEntity<ProblemDetail> handleDuplicateImageOrder(
			DuplicateImageOrderException exception,
			HttpServletRequest request
	) {
		return response(HttpStatus.CONFLICT, exception.getMessage(), "duplicate_image_order", request);
	}

	@ExceptionHandler(ImageLimitException.class)
	ResponseEntity<ProblemDetail> handleImageLimit(ImageLimitException exception, HttpServletRequest request) {
		return response(HttpStatus.CONFLICT, exception.getMessage(), "image_limit_reached", request);
	}

	@ExceptionHandler(DataIntegrityViolationException.class)
	ResponseEntity<ProblemDetail> handleConflict(DataIntegrityViolationException exception, HttpServletRequest request) {
		return response(HttpStatus.CONFLICT, "The request conflicts with existing data", "data_conflict", request);
	}

	@ExceptionHandler(MaxUploadSizeExceededException.class)
	ResponseEntity<ProblemDetail> handleLargeUpload(MaxUploadSizeExceededException exception, HttpServletRequest request) {
		return response(HttpStatus.CONTENT_TOO_LARGE, "The uploaded file is too large", "upload_too_large", request);
	}

	@ExceptionHandler(StorageException.class)
	ResponseEntity<ProblemDetail> handleStorageFailure(StorageException exception, HttpServletRequest request) {
		LOGGER.error("Image storage failure", exception);
		return response(HttpStatus.INTERNAL_SERVER_ERROR, "Image storage operation failed", "storage_error", request);
	}

	@ExceptionHandler(Exception.class)
	ResponseEntity<ProblemDetail> handleUnexpected(Exception exception, HttpServletRequest request) {
		LOGGER.error("Unexpected request failure", exception);
		return response(HttpStatus.INTERNAL_SERVER_ERROR, "An unexpected error occurred", "internal_error", request);
	}

	private static ResponseEntity<ProblemDetail> response(
			HttpStatus status,
			String detail,
			String code,
			HttpServletRequest request
	) {
		return ResponseEntity.status(status).body(problem(status, detail, code, request));
	}

	private static ProblemDetail problem(HttpStatus status, String detail, String code, HttpServletRequest request) {
		ProblemDetail problem = ProblemDetail.forStatusAndDetail(status, detail);
		problem.setTitle(status.getReasonPhrase());
		problem.setInstance(URI.create(request.getRequestURI()));
		problem.setProperty("code", code);
		problem.setProperty("timestamp", Instant.now());
		return problem;
	}
}
